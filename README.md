# 忆曲线

离线复习提醒 Android App：一个原生 WebView 壳 + 单文件前端，无需联网，安装包很小。

## 功能

* **知识点复习**：按艾宾浩斯节点安排复习，绑定科目考试日期，计划截止到考前一天
* **术语库**：记录计算机概念 / 简称、英文全称、中文含义和解释，支持关键词查询
* **诗词集**：收藏喜欢的诗词，标题卡片 + 详情页
* **六级单词**：按天导入单词组，中文遮挡复习，支持记录位置、下次继续
* **统一管理**：单词组、知识点、诗词、术语都有独立管理页，编辑 / 删除只在管理页进行
* **本地持久化**：所有增删改即时写入本地存储，退出 App、杀进程后重开数据仍在
* **离线可用**：不申请网络权限，所有数据只存在手机本地

## 界面预览

> 以下为浏览器原型截图；App 内会去掉预览工具栏并全屏显示。

| 今日复习 | 六级单词 | 术语库 |
| :---: | :---: | :---: |
| ![今日复习](screenshots/screen_today.jpg) | ![六级单词](screenshots/screen_words.jpg) | ![术语库](screenshots/screen_terms.jpg) |

## 下载安装

**Android**：扫码直接下载 APK，或从 [Releases](https://github.com/yeningjie/finalapp2/releases/latest) 下载。

[![Android APK 下载二维码](screenshots/download_qr.png)](https://github.com/yeningjie/finalapp2/releases/download/v1.0/yiquxian.apk)

直接下载：[yiquxian.apk](https://github.com/yeningjie/finalapp2/releases/download/v1.0/yiquxian.apk)

扫码后若微信拦截下载，请点右上角菜单 →「在浏览器打开」，下载后点击安装（需允许安装未知来源应用）。

要求 Android 7.0（API 24）及以上。

## 构建

构建需要 JDK 17+。如果终端 `JAVA_HOME` 指向 JDK 8，请先切换到 JDK 17/21。

```bash
# 编译 debug 包
./gradlew assembleDebug

# 产物
app/build/outputs/apk/debug/app-debug.apk
```

要求 Android 7.0（API 24）及以上。

## 技术说明

* 原生 Android（Java + Gradle Kotlin DSL）+ WebView，不使用 Flutter / React Native
* 界面由 `app/src/main/assets/index.html` 单文件渲染，无第三方前端依赖
* WebView 按设备宽度 1:1 渲染，关闭整页缩放，保证触摸位置准确
* 页面通过 `file:` 协议自动切换全屏模式：隐藏原型工具栏、假状态栏和浏览器通知入口
* 数据保存在 WebView localStorage；卸载 App 或清除应用数据会清空
* 系统返回键先交给页面处理：关闭日期弹窗或返回上一页，在根页面再退出 App

## 说明

当前 WebView 壳没有接入系统级定时通知。打开 App 即可看到今日待复习列表、底部导航角标和六级单词倒计时；如果需要锁屏/后台通知，需要后续增加原生通知能力。

## 隐私

本应用不申请网络权限，不收集、不上传任何数据。所有内容仅保存在设备本地，卸载应用即清除。

包名：`com.yeningjie.yiquxian`　版本：`1.0`
