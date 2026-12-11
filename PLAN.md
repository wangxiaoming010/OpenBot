# 实施与验证
1. 以 v1.2.14 源码归档为基线，分别在源码根目录和 desktop 目录安装锁定的依赖。
2. 改真实主界面组件，首批覆盖默认侧栏、会话面板和机器人面板；提供双向切换。
3. 用上游 Desktop Workbench 在回环地址打开真实组件，测试英文 → 中文 → 刷新 → 英文。
4. 核对官方应用签名，不覆盖应用，不接入真实账户、容器、API Key 或生产数据。

## 复现
在干净的 `v1.2.14` 源码目录应用补丁后，使用 Bun 1.4.3 与已安装的 Chrome：

```sh
bun install --frozen-lockfile
(cd desktop && bun install --frozen-lockfile)
WORKBENCH_PORT=18321 WORKBENCH_APP_PORT=18323 OPENBOT_APP_BROWSER=1 \
  bun test desktop/workbench/preview-locale.browser.test.ts
```

手动预览：在 `desktop` 目录执行 `WORKBENCH_PORT=18321 WORKBENCH_APP_PORT=18323 bun run desktop-workbench`，
打开 `http://localhost:18321/workbench/`，点击预览窗口左下角“中文”。
Workbench 默认将场景状态存到临时内存；自动化验证只让语言偏好走 Chrome 原生存储，其余仍是测试数据。
