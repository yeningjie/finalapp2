﻿# 忆曲线

离线复习与记忆提醒 App：Android 原生 WebView 外壳 + 轻量前端，数据只保存在手机本地，不联网、不上传。

## 界面预览

| 今日 | 课程 | 自习 |
| --- | --- | --- |
| ![今日](screenshots/preview_today.png) | ![课程](screenshots/preview_courses.png) | ![自习](screenshots/preview_focus.png) |

## 功能

* **三语界面**：中文 / English / Tiếng Việt，默认中文，切换后整个界面立即生效并记住选择
* **知识点复习**：按艾宾浩斯节点安排复习，可绑定课程考试日期，计划截止到考前一天；打开即显示知识点标题，自己复习完点「完成复习」再选择轻松度
* **逾期任务**：逾期天数可自定义；超过阈值后移入「课程 → 逾期任务」，记录仍保留，可稍后补做
* **每日提醒**：早上 9:00 提醒今日复习内容，晚上 22:30 提醒还没完成的任务，午夜 00:00 可发送学习总结（系统本地通知）
* **六级单词**：按天导入单词组，中文遮挡复习，支持记录位置、下次继续
* **术语库 / 诗词集**：术语支持简称、英文全称、中文含义和解释；诗词支持逐句自测与字号调节
* **专注自习**：正计时 / 倒计时，按本地日期累计，学习记录支持日、周、月视图
* **自动清理**：计时记录只保留本月和上月，更早的会在每月自动清理，避免长期占用存储
* **学期管理**：新建、编辑、结束和删除学期；删除有课程时会二次确认
* **统一管理**：单词组、知识点、诗词、术语都有独立管理页，编辑 / 删除只在管理页进行
* **本地持久化**：所有增删改即时写入本地存储，退出 App、关机重启后数据仍在
* **备份与恢复**：可导出全部数据为 JSON，换手机或重装后导入恢复
* **离线可用**：不申请网络权限，所有数据只存在手机本地

## 下载安装

**Android**：扫码直接下载 APK，或从 [Releases](https://github.com/yeningjie/forgetting_curve_app/releases/latest) 下载。

[![Android APK 下载二维码](screenshots/download_qr.png)](https://github.com/yeningjie/forgetting_curve_app/releases/download/v2.2/yiquxian.apk)

直接下载：[yiquxian.apk](https://github.com/yeningjie/forgetting_curve_app/releases/download/v2.2/yiquxian.apk)

扫码后若微信拦截下载，请点右上角菜单 →「在浏览器打开」，下载后点击安装（需允许安装未知来源应用）。

要求 Android 7.0（API 24）及以上。

## 覆盖升级与数据保留

* 新版本保持同一包名 `com.yeningjie.yiquxian` 和同一签名证书，**直接覆盖安装即可保留原有课程、知识点、单词、术语、诗词、自习记录和设置**。
* 请不要先卸载旧版本；卸载或清除应用数据会清空本地数据。
* 建议偶尔在「我的 → 备份与恢复」导出一次 JSON 备份。

## 通知说明

* 早上 9:00：当天有到期内容时，列出要复习的课程知识点和六级单词组。
* 晚上 22:30：当天还有没完成的任务时，列出剩余内容；全部完成则不打扰。
* 午夜 00:00：可选的昨日学习总结，默认关闭。
* 通知由 Android 系统本地闹钟发送，锁屏、切到后台也能收到；手机重启或 App 更新后会自动重新排程。
* Android 13 及以上首次打开会请求通知权限；如果拒绝，其他功能仍可正常使用。
* 部分手机的省电策略可能让提醒晚几分钟。

## 构建

构建需要 JDK 17+。如果终端 `JAVA_HOME` 指向 JDK 8，请先切换到 JDK 17/21。

```bash
# 编译 debug 包
./gradlew assembleDebug

# 产物
app/build/outputs/apk/debug/app-debug.apk
```

## 技术说明

* 原生 Android（Java + Gradle Kotlin DSL）+ WebView，不使用 Flutter / React Native
* 界面由 `app/src/main/assets/` 下的 HTML / CSS / 原生 JavaScript 渲染，无第三方前端依赖
* 数据保存在 WebView localStorage（键名 `yiquxian.data.v2`）
* 网页通过 `YXAndroid` 桥把待复习摘要同步给原生；原生用 AlarmManager 安排每日提醒，重启后由广播接收器重新排程
* WebView 按设备宽度 1:1 渲染，关闭整页缩放，保证触摸位置准确
* 系统返回键先交给页面处理：关闭弹窗或返回上一页，在根页面再退出 App

## 隐私

本应用不申请网络权限，不收集、不上传任何数据。所有内容仅保存在设备本地，卸载应用即清除。

包名：`com.yeningjie.yiquxian`　版本：`2.2`（versionCode 6）


