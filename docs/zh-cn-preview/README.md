# OpenBot 1.2.14 简体中文预览

这是基于 [OpenBot v1.2.14](https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.14) 的社区源码预览，不是官方语言包，也不是 macOS 安装包。此分支已经包含汉化改动，无须再应用补丁。若使用干净的 v1.2.14 源码，可另行下载 [补丁](openbot-1.2.14-zh-CN.patch)，先用 `git apply --check` 检查，再用 `git apply` 应用。

首批覆盖默认主界面的导航、会话面板和首页文案；不会翻译原生安装向导、用户输入或其余全部页面。

## 本地预览

需要 Bun 1.4.3。在分支源码根目录执行：

```sh
bun install --frozen-lockfile
(cd desktop && bun install --frozen-lockfile)
(cd desktop && WORKBENCH_PORT=18321 WORKBENCH_APP_PORT=18323 bun run desktop-workbench)
```

打开 [本地 Workbench](http://localhost:18321/workbench/)，在预览窗口左下角点「中文」或「EN」。使用测试数据，无须登录或填写 API Key，不影响已安装的桌面应用。

## 验证

安装 Chrome 后在源码根目录运行：

```sh
WORKBENCH_PORT=18321 WORKBENCH_APP_PORT=18323 OPENBOT_APP_BROWSER=1 \
  bun test desktop/workbench/preview-locale.browser.test.ts
```

已验证英文 → 简体中文 → 刷新保留 → 英文。Workbench 平时使用每个场景的临时存储，测试仅让语言偏好使用该测试浏览器自己的持久存储。截图左下角的 v1.2.0 是 Workbench 模拟版本号，不是源码版本。

![简体中文](openbot-zh-CN.jpg)

[英文对照截图](openbot-en.jpg)
