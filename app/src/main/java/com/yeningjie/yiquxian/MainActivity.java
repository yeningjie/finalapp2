package com.yeningjie.yiquxian;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 系统栏配色与 App 背景一致，浅色背景配深色图标
        getWindow().setStatusBarColor(Color.parseColor("#FFFBFE"));
        getWindow().setNavigationBarColor(Color.parseColor("#FFFBFE"));
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.parseColor("#FFFBFE")));

        int uiFlags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            uiFlags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        }
        getWindow().getDecorView().setSystemUiVisibility(uiFlags);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#FFFBFE"));
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setDatabaseEnabled(true);
        // 尊重页面 viewport（width=device-width），按设备宽度 1:1 渲染
        webView.getSettings().setUseWideViewPort(true);
        // 关闭整页缩放，否则会出现触摸坐标与元素位置错位
        webView.getSettings().setLoadWithOverviewMode(false);
        webView.getSettings().setSupportZoom(false);
        webView.getSettings().setBuiltInZoomControls(false);
        webView.getSettings().setTextZoom(100);
        webView.setWebViewClient(new WebViewClient());
        // WebView 默认不显示 JS confirm，会导致页面里的删除确认直接返回 false。
        // 这里用原生弹窗实现 confirm / alert，保证手机上的删除等操作可用。
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsConfirm(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("确定", new DialogInterface.OnClickListener() {
                            @Override
                            public void onClick(DialogInterface dialog, int which) {
                                result.confirm();
                            }
                        })
                        .setNegativeButton("取消", new DialogInterface.OnClickListener() {
                            @Override
                            public void onClick(DialogInterface dialog, int which) {
                                result.cancel();
                            }
                        })
                        .setOnCancelListener(new DialogInterface.OnCancelListener() {
                            @Override
                            public void onCancel(DialogInterface dialog) {
                                result.cancel();
                            }
                        })
                        .show();
                return true;
            }

            @Override
            public boolean onJsAlert(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("确定", new DialogInterface.OnClickListener() {
                            @Override
                            public void onClick(DialogInterface dialog, int which) {
                                result.confirm();
                            }
                        })
                        .setOnCancelListener(new DialogInterface.OnCancelListener() {
                            @Override
                            public void onCancel(DialogInterface dialog) {
                                result.cancel();
                            }
                        })
                        .show();
                return true;
            }
        });
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.requestFocus();
        webView.addJavascriptInterface(new AndroidBridge(), "YXAndroid");
        webView.loadUrl("file:///android_asset/index.html");
        setContentView(webView);

        NotificationHelper.ensureChannel(this);
        // Android 13+ 第一次打开时申请通知权限
        SharedPreferences prefs = getSharedPreferences(ReminderScheduler.PREFS, Context.MODE_PRIVATE);
        if(!prefs.getBoolean(ReminderScheduler.KEY_PERM_ASKED, false)){
            askNotificationPermission();
        }
    }

    private void askNotificationPermission(){
        if(Build.VERSION.SDK_INT < 33) return;
        if(NotificationHelper.hasPermission(this)) return;
        getSharedPreferences(ReminderScheduler.PREFS, Context.MODE_PRIVATE)
                .edit().putBoolean(ReminderScheduler.KEY_PERM_ASKED, true).apply();
        requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 4001);
    }

    /** 网页通过 YXAndroid 调用原生提醒能力 */
    private class AndroidBridge {
        @JavascriptInterface
        public String permission(){
            if(NotificationHelper.hasPermission(MainActivity.this)) return "granted";
            boolean asked = getSharedPreferences(ReminderScheduler.PREFS, Context.MODE_PRIVATE)
                    .getBoolean(ReminderScheduler.KEY_PERM_ASKED, false);
            return asked ? "denied" : "default";
        }

        @JavascriptInterface
        public void requestPermission(){
            runOnUiThread(new Runnable(){
                @Override
                public void run(){ askNotificationPermission(); }
            });
        }

        @JavascriptInterface
        public void syncReminders(String json){
            if(json == null || json.length() == 0) return;
            ReminderScheduler.saveSnapshot(MainActivity.this, json);
        }

        @JavascriptInterface
        public String reminderStatus(){
            return ReminderScheduler.statusJson(MainActivity.this);
        }

        /** 打开系统里本应用的通知设置，用于权限被关闭后重新开启 */
        @JavascriptInterface
        public void openNotificationSettings(){
            runOnUiThread(new Runnable(){
                @Override
                public void run(){
                    try{
                        Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                        i.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                        startActivity(i);
                    }catch(Exception err){
                        try{
                            startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                    Uri.parse("package:" + getPackageName())));
                        }catch(Exception ignored){}
                    }
                }
            });
        }

        /** 申请精确闹钟权限（Android 12+ 部分系统需要手动允许） */
        @JavascriptInterface
        public void openExactAlarmSettings(){
            runOnUiThread(new Runnable(){
                @Override
                public void run(){
                    if(Build.VERSION.SDK_INT < 31) return;
                    try{
                        Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(i);
                    }catch(Exception ignored){}
                }
            });
        }

        /** 引导关闭电池优化，减少后台提醒被系统清理 */
        @JavascriptInterface
        public void requestIgnoreBattery(){
            runOnUiThread(new Runnable(){
                @Override
                public void run(){
                    if(Build.VERSION.SDK_INT < 23) return;
                    try{
                        Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(i);
                    }catch(Exception err){
                        try{ startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); }
                        catch(Exception ignored){}
                    }
                }
            });
        }

        @JavascriptInterface
        public void showNotification(String title, String body, String tag){
            int id = 9199;
            if(tag != null && tag.length() > 0){
                id = 9200 + Math.abs(tag.hashCode() % 500);
            }
            NotificationHelper.showCustom(MainActivity.this, title, body, id);
        }
    }

    @Override
    protected void onResume(){
        super.onResume();
        // 回到应用时重排一次闹钟，并补发当天因为省电策略被漏掉的提醒
        ReminderScheduler.reschedule(this);
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        // 先交给页面处理：关闭日期弹窗或返回上一页；页面在根页面时退出 App
        webView.evaluateJavascript(
                "(function(){return window.androidBack ? window.androidBack() : false;})()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (!"true".equals(value)) {
                            finish();
                        }
                    }
                });
    }
}
