package com.yeningjie.yiquxian;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/**
 * 根据网页同步过来的数据快照，生成早间、晚间和午夜通知。
 */
public final class NotificationHelper {
    public static final String CHANNEL_ID = "yiquxian_daily";

    private NotificationHelper(){}

    public static void ensureChannel(Context ctx){
        if(Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if(nm == null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL_ID, "学习提醒", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("每日复习、未完成提醒与学习总结");
        nm.createNotificationChannel(ch);
    }

    public static boolean hasPermission(Context ctx){
        if(Build.VERSION.SDK_INT >= 33){
            return ctx.checkSelfPermission("android.permission.POST_NOTIFICATIONS") == PackageManager.PERMISSION_GRANTED;
        }
        return true;
    }

    public static void showKind(Context ctx, String kind){
        if(!hasPermission(ctx)) return;
        // 当天已经发过同一类提醒就不再重复（闹钟触发和打开应用补发共用这个标记）
        if(ReminderScheduler.sentToday(ctx, kind)) return;
        String json = ReminderScheduler.snapshot(ctx);
        if(json == null || json.length() == 0) return;
        JSONObject root;
        try{ root = new JSONObject(json); }catch(Exception err){ return; }
        String lang = root.optString("lang", "zh");
        String body = null;
        String title = null;
        if("morning".equals(kind)){
            body = buildReview(ctx, root, true);
            title = titleFor("morning", lang);
        }else if("evening".equals(kind)){
            body = buildReview(ctx, root, false);
            title = titleFor("evening", lang);
        }else if("midnight".equals(kind)){
            JSONObject settings = root.optJSONObject("settings");
            if(settings != null && !settings.optBoolean("midnight", false)) return;
            body = buildMidnight(root);
            title = titleFor("midnight", lang);
        }
        if(body == null) return;
        int id = "morning".equals(kind) ? 9101 : "evening".equals(kind) ? 9102 : 9103;
        if(post(ctx, title, body, id)) ReminderScheduler.markSent(ctx, kind);
    }

    public static void showCustom(Context ctx, String title, String body, int id){
        if(!hasPermission(ctx)) return;
        if(title == null || title.length() == 0) title = "忆曲线";
        post(ctx, title, body == null ? "" : body, id <= 0 ? 9199 : id);
    }

    private static String titleFor(String kind, String lang){
        if("morning".equals(kind)) return L(lang, "忆曲线 · 今日复习", "Yiquxian · Today's review", "Yiquxian · Ôn tập hôm nay");
        if("evening".equals(kind)) return L(lang, "忆曲线 · 还没完成", "Yiquxian · Still unfinished", "Yiquxian · Chưa hoàn thành");
        if("preview".equals(kind)) return L(lang, "忆曲线 · 通知预览", "Yiquxian · Notification preview", "Yiquxian · Xem trước thông báo");
        return L(lang, "忆曲线 · 今日学习总结", "Yiquxian · Today's study summary", "Yiquxian · Tóm tắt học hôm nay");
    }

    private static String buildReview(Context ctx, JSONObject root, boolean morning){
        String lang = root.optString("lang", "zh");
        DueInfo due = collectDue(root);
        int total = due.points + due.groups;
        if(total <= 0) return null;
        String list = dueList(due, lang);
        if(morning){
            return L(lang,
                    "今天要复习 " + total + " 项：" + list + "。",
                    total + (total == 1 ? " item" : " items") + " due today: " + list + ".",
                    "Hôm nay cần ôn " + total + " mục: " + list + ".");
        }
        return L(lang,
                "今天还有 " + total + " 项没完成：" + list + "。有精力的话可以现在补上。",
                total + (total == 1 ? " item" : " items") + " still unfinished today: " + list + ". Catch up if you can.",
                "Hôm nay còn " + total + " mục chưa xong: " + list + ". Tranh thủ bù nếu có thể.");
    }

    private static String buildMidnight(JSONObject root){
        String lang = root.optString("lang", "zh");
        JSONObject days = root.optJSONObject("focusDays");
        JSONObject settings = root.optJSONObject("settings");
        boolean noRecord = settings != null && settings.optBoolean("noRecord", false);
        Date now = new Date();
        Date yesterday = addDays(now, -1);
        String yISO = iso(yesterday);
        long sec = days == null ? 0 : days.optLong(yISO, 0);
        if(sec <= 0 && !noRecord) return null;
        String text;
        if(sec <= 0){
            text = L(lang,
                    "今天没有记录学习时间，也没关系，想学时随时回来。",
                    "No study time recorded today. That is okay; come back whenever you want to study.",
                    "Hôm nay không có thời gian học. Không sao; quay lại khi bạn muốn.");
        }else{
            String dur = duration(sec, lang);
            text = L(lang,
                    dateLabel(yISO, lang) + "记录了 " + dur + " 学习时间，辛苦了，明天继续按自己的节奏来。",
                    dateLabel(yISO, lang) + " recorded " + dur + " of study time. Well done; keep going at your own pace tomorrow.",
                    dateLabel(yISO, lang) + " đã ghi " + dur + " thời gian học. Cố gắng nhé, mai tiếp tục theo nhịp của bạn.");
        }
        Calendar yc = Calendar.getInstance();
        yc.setTime(yesterday);
        if(yc.get(Calendar.DAY_OF_WEEK) == Calendar.SUNDAY && days != null){
            Date monday = addDays(yesterday, -6);
            long week = sumRange(days, iso(monday), yISO);
            text += L(lang,
                    " 本周累计 " + duration(week, lang) + "。",
                    " This week: " + duration(week, lang) + ".",
                    " Tuần này: " + duration(week, lang) + ".");
        }
        Calendar nc = Calendar.getInstance();
        nc.setTime(now);
        if(yc.get(Calendar.MONTH) != nc.get(Calendar.MONTH) && days != null){
            Date monthStart = firstOfMonth(yesterday);
            long month = sumRange(days, iso(monthStart), yISO);
            text += L(lang,
                    " 本月累计 " + duration(month, lang) + "。",
                    " This month: " + duration(month, lang) + ".",
                    " Tháng này: " + duration(month, lang) + ".");
        }
        return text;
    }

    private static String dueList(DueInfo due, String lang){
        List<String> names = new ArrayList<>();
        names.addAll(due.pointNames);
        if(due.groups > 0){
            names.add(L(lang,
                    "六级单词 " + due.groups + " 组",
                    due.groups + " CET-6 word group" + (due.groups > 1 ? "s" : ""),
                    due.groups + " nhóm từ CET-6"));
        }
        int limit = Math.min(3, names.size());
        StringBuilder sb = new StringBuilder();
        for(int i = 0; i < limit; i++){
            if(i > 0) sb.append(L(lang, "、", ", ", ", "));
            sb.append(names.get(i));
        }
        if(due.points > 3){
            int total = due.points + due.groups;
            sb.append(L(lang, "…（共 " + total + " 项）", "… (" + total + " items)", "… (tổng " + total + " mục)"));
        }
        return sb.toString();
    }

    private static class DueInfo {
        int points;
        int groups;
        List<String> pointNames = new ArrayList<>();
    }

    private static DueInfo collectDue(JSONObject root){
        DueInfo info = new DueInfo();
        String today = iso(new Date());
        int limit = root.optInt("overdueLimit", 7);
        JSONArray pts = root.optJSONArray("points");
        if(pts != null){
            for(int i = 0; i < pts.length(); i++){
                JSONObject p = pts.optJSONObject(i);
                if(p == null) continue;
                String exam = p.optString("exam", "");
                if(exam.length() > 0 && exam.compareTo(today) <= 0) continue;
                String next = p.optString("next", "");
                if(!isDue(next, today, limit)) continue;
                info.points++;
                String course = p.optString("course", "");
                String title = p.optString("title", "");
                info.pointNames.add(course + " · " + clip(title, 16));
            }
        }
        JSONArray gs = root.optJSONArray("groups");
        String wordExam = root.optString("wordExam", "");
        boolean wordEnded = wordExam.length() > 0 && wordExam.compareTo(today) <= 0;
        if(gs != null && !wordEnded){
            for(int i = 0; i < gs.length(); i++){
                JSONObject g = gs.optJSONObject(i);
                if(g == null) continue;
                if(isDue(g.optString("next", ""), today, limit)) info.groups++;
            }
        }
        return info;
    }

    private static boolean isDue(String next, String today, int limit){
        if(next == null || next.length() == 0) return false;
        if(next.compareTo(today) > 0) return false;
        long overdue = daysBetween(next, today);
        return overdue >= 0 && overdue <= limit;
    }

    private static boolean post(Context ctx, String title, String body, int id){
        ensureChannel(ctx);
        try{
            Intent intent = new Intent(ctx, MainActivity.class);
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            int flags = PendingIntent.FLAG_UPDATE_CURRENT;
            if(Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getActivity(ctx, id, intent, flags);
            Notification.Builder builder;
            if(Build.VERSION.SDK_INT >= 26){
                builder = new Notification.Builder(ctx, CHANNEL_ID);
            }else{
                builder = new Notification.Builder(ctx);
                builder.setPriority(Notification.PRIORITY_DEFAULT);
            }
            builder.setSmallIcon(android.R.drawable.ic_popup_reminder)
                    .setColor(0xFF5B5BD6)
                    .setContentTitle(title)
                    .setContentText(body)
                    .setStyle(new Notification.BigTextStyle().bigText(body))
                    .setAutoCancel(true)
                    .setContentIntent(pi)
                    .setWhen(System.currentTimeMillis());
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if(nm != null){
                nm.notify(id, builder.build());
                return true;
            }
            return false;
        }catch(Exception err){
            // 通知失败不影响 App 使用
            return false;
        }
    }

    private static String L(String lang, String zh, String en, String vi){
        if("en".equals(lang)) return en;
        if("vi".equals(lang)) return vi;
        return zh;
    }

    private static String clip(String s, int max){
        if(s == null) return "";
        return s.length() > max ? s.substring(0, max) + "…" : s;
    }

    private static String iso(Date date){
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(date);
    }

    private static Date parse(String s){
        try{ return new SimpleDateFormat("yyyy-MM-dd", Locale.US).parse(s); }
        catch(Exception err){ return null; }
    }

    private static Date addDays(Date date, int days){
        Calendar c = Calendar.getInstance();
        c.setTime(date);
        c.add(Calendar.DAY_OF_YEAR, days);
        return c.getTime();
    }

    private static Date firstOfMonth(Date date){
        Calendar c = Calendar.getInstance();
        c.setTime(date);
        c.set(Calendar.DAY_OF_MONTH, 1);
        return c.getTime();
    }

    private static long daysBetween(String from, String to){
        Date a = parse(from), b = parse(to);
        if(a == null || b == null) return 0;
        Calendar ca = Calendar.getInstance();
        ca.setTime(a);
        ca.set(Calendar.HOUR_OF_DAY, 12);
        ca.set(Calendar.MINUTE, 0);
        ca.set(Calendar.SECOND, 0);
        ca.set(Calendar.MILLISECOND, 0);
        Calendar cb = Calendar.getInstance();
        cb.setTime(b);
        cb.set(Calendar.HOUR_OF_DAY, 12);
        cb.set(Calendar.MINUTE, 0);
        cb.set(Calendar.SECOND, 0);
        cb.set(Calendar.MILLISECOND, 0);
        return Math.round((cb.getTimeInMillis() - ca.getTimeInMillis()) / 86400000.0);
    }

    private static long sumRange(JSONObject days, String fromISO, String toISO){
        long total = 0;
        java.util.Iterator<String> it = days.keys();
        while(it.hasNext()){
            String key = it.next();
            if(key.compareTo(fromISO) >= 0 && key.compareTo(toISO) <= 0){
                total += days.optLong(key, 0);
            }
        }
        return total;
    }

    private static String duration(long sec, String lang){
        long minutes = Math.round(sec / 60.0);
        long h = minutes / 60;
        long m = minutes % 60;
        if("en".equals(lang)){
            if(h > 0) return m > 0 ? h + " h " + m + " min" : h + " h";
            return Math.max(1, minutes) + " min";
        }
        if("vi".equals(lang)){
            if(h > 0) return m > 0 ? h + " giờ " + m + " phút" : h + " giờ";
            return Math.max(1, minutes) + " phút";
        }
        if(h > 0) return m > 0 ? h + " 小时 " + m + " 分钟" : h + " 小时";
        return Math.max(1, minutes) + " 分钟";
    }

    private static String dateLabel(String isoDate, String lang){
        Date d = parse(isoDate);
        if(d == null) return isoDate;
        Calendar c = Calendar.getInstance();
        c.setTime(d);
        int month = c.get(Calendar.MONTH) + 1;
        int day = c.get(Calendar.DAY_OF_MONTH);
        if("en".equals(lang)){
            String[] months = {"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"};
            return months[month - 1] + " " + day;
        }
        if("vi".equals(lang)) return day + " Th" + month;
        return month + "月" + day + "日";
    }
}
