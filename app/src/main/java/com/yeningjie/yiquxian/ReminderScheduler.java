package com.yeningjie.yiquxian;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.PowerManager;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/**
 * 把网页传来的复习数据保存下来，并按早上 9:00、晚上 22:30、午夜 00:00
 * 安排系统本地闹钟。每次触发后由 ReminderReceiver 重新安排下一天。
 *
 * 可靠性处理：
 * 1. 优先使用精确闹钟（setExactAndAllowWhileIdle），避免被系统省电策略延迟；
 * 2. 记录“今天是否已经发过”，闹钟和补发不会重复；
 * 3. 打开应用或数据变化时，如果当天提醒时间已过但还没发过，立即补发，
 *    解决闹钟被系统拦截、错过时间的问题。
 */
public final class ReminderScheduler {
    public static final String PREFS = "yiquxian_reminders";
    public static final String KEY_SNAPSHOT = "snapshot";
    public static final String KEY_PERM_ASKED = "perm_asked";
    public static final String ACTION_PREFIX = "com.yeningjie.yiquxian.REMIND_";

    private ReminderScheduler(){}

    public static void saveSnapshot(Context ctx, String json){
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit().putString(KEY_SNAPSHOT, json).apply();
        reschedule(ctx);
    }

    public static String snapshot(Context ctx){
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .getString(KEY_SNAPSHOT, "");
    }

    private static SharedPreferences prefs(Context ctx){
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private static String today(){
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    /** 某类提醒今天是否已经发送过 */
    public static boolean sentToday(Context ctx, String kind){
        return today().equals(prefs(ctx).getString("sent_" + kind, ""));
    }

    /** 记录某类提醒今天已经发送 */
    public static void markSent(Context ctx, String kind){
        prefs(ctx).edit().putString("sent_" + kind, today()).apply();
    }

    public static void reschedule(Context ctx){
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if(am == null) return;
        boolean morning = true, evening = true, midnight = false;
        try{
            JSONObject root = new JSONObject(snapshot(ctx));
            JSONObject s = root.optJSONObject("settings");
            if(s != null){
                morning = s.optBoolean("morning", true);
                evening = s.optBoolean("evening", true);
                midnight = s.optBoolean("midnight", false);
            }
        }catch(Exception ignored){}

        cancel(ctx, am, "morning");
        cancel(ctx, am, "evening");
        cancel(ctx, am, "midnight");

        if(morning) schedule(ctx, am, "morning", 9, 0);
        if(evening) schedule(ctx, am, "evening", 22, 30);
        if(midnight) schedule(ctx, am, "midnight", 0, 0);

        catchUp(ctx, morning, evening);
    }

    /** 当天提醒时间已过但还没发过时，打开应用立即补发一次 */
    private static void catchUp(Context ctx, boolean morning, boolean evening){
        try{
            if(!NotificationHelper.hasPermission(ctx)) return;
            Calendar now = Calendar.getInstance();
            int mins = now.get(Calendar.HOUR_OF_DAY) * 60 + now.get(Calendar.MINUTE);
            if(morning && mins >= 540 && mins < 720){
                NotificationHelper.showKind(ctx, "morning");
            }
            if(evening && mins >= 1350){
                NotificationHelper.showKind(ctx, "evening");
            }
        }catch(Exception ignored){}
    }

    private static int requestCode(String kind){
        if("morning".equals(kind)) return 9101;
        if("evening".equals(kind)) return 9102;
        return 9103;
    }

    private static PendingIntent pending(Context ctx, String kind){
        Intent intent = new Intent(ctx, ReminderReceiver.class);
        intent.setAction(ACTION_PREFIX + kind.toUpperCase(Locale.US));
        intent.putExtra(ReminderReceiver.EXTRA_KIND, kind);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if(Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(ctx, requestCode(kind), intent, flags);
    }

    private static void cancel(Context ctx, AlarmManager am, String kind){
        try{ am.cancel(pending(ctx, kind)); }catch(Exception ignored){}
        prefs(ctx).edit().putLong("next_" + kind, 0L).apply();
    }

    private static boolean canExact(AlarmManager am){
        if(Build.VERSION.SDK_INT >= 31) return am.canScheduleExactAlarms();
        return true;
    }

    private static void schedule(Context ctx, AlarmManager am, String kind, int hour, int minute){
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, 5);
        cal.set(Calendar.MILLISECOND, 0);
        if(cal.getTimeInMillis() <= System.currentTimeMillis()){
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }
        long at = cal.getTimeInMillis();
        PendingIntent pi = pending(ctx, kind);
        try{
            // 有精确闹钟能力时按时触发；否则退回非精确闹钟，仍由打开应用时补发兜底
            if(canExact(am)){
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            }else{
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            }
            prefs(ctx).edit().putLong("next_" + kind, at).apply();
        }catch(Exception err){
            try{
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                prefs(ctx).edit().putLong("next_" + kind, at).apply();
            }catch(Exception ignored){}
        }
    }

    /** 通知设置页使用的系统状态，便于用户自查提醒为什么没响 */
    public static String statusJson(Context ctx){
        JSONObject o = new JSONObject();
        try{
            o.put("permission", NotificationHelper.hasPermission(ctx));
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            o.put("exact", Build.VERSION.SDK_INT < 31 || (am != null && am.canScheduleExactAlarms()));
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            o.put("batteryIgnored", Build.VERSION.SDK_INT < 23
                    || (pm != null && pm.isIgnoringBatteryOptimizations(ctx.getPackageName())));
            int importance = -1;
            if(Build.VERSION.SDK_INT >= 26){
                NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
                if(nm != null){
                    NotificationChannel ch = nm.getNotificationChannel(NotificationHelper.CHANNEL_ID);
                    if(ch != null) importance = ch.getImportance();
                }
            }
            o.put("channel", importance);
            SharedPreferences p = prefs(ctx);
            o.put("nextMorning", p.getLong("next_morning", 0L));
            o.put("nextEvening", p.getLong("next_evening", 0L));
            o.put("nextMidnight", p.getLong("next_midnight", 0L));
            o.put("sentMorning", p.getString("sent_morning", ""));
            o.put("sentEvening", p.getString("sent_evening", ""));
        }catch(Exception ignored){}
        return o.toString();
    }
}
