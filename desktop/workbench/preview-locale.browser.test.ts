import { expect, test } from "bun:test";
import { chromium } from "playwright-core";
import { ensureServer } from "./server";

test.skipIf(process.env.OPENBOT_APP_BROWSER !== "1")(
  "真实主界面可以切换简体中文，刷新后保留，再切回英文",
  async () => {
    const server = await ensureServer();
    try {
      const browser = await chromium.launch({ channel: "chrome" });
      try {
        const page = await browser.newPage({
          viewport: { width: 2000, height: 1500 },
          reducedMotion: "reduce",
        });
        // Workbench resets fixture storage on reload. Opt in to browser storage
        // for this one preference in the test's disposable browser context.
        await page.addInitScript(() => {
          window.localStorage.setItem("workbench.test.persistLocale", "1");
        });
        await page.goto(`${server.url}/workbench/`);
        const win = page.locator("[data-workbench-window]");
        const app = page.frameLocator("[data-workbench-window] iframe");
        const toggle = app.getByRole("button", { name: "简体中文 / English" });
        const english = app.getByRole("textbox", {
          name: "Search conversations",
        });
        const chinese = app.getByRole("textbox", { name: "搜索会话" });
        await english.waitFor({ timeout: 60_000 });
        expect(await toggle.getAttribute("aria-pressed")).toBe("false");
        const out = process.env.OPENBOT_PREVIEW_SCREENSHOTS;
        if (out) await win.screenshot({ path: `${out}/openbot-en.png` });
        await toggle.click({ timeout: 10_000 });
        await chinese.waitFor({ timeout: 10_000 });
        expect(await toggle.getAttribute("aria-pressed")).toBe("true");
        expect(await chinese.getAttribute("placeholder")).toBe("搜索…");
        await app
          .getByRole("heading", { name: "开始会话" })
          .waitFor({ timeout: 10_000 });
        await page.mouse.move(0, 0);
        if (out) await win.screenshot({ path: `${out}/openbot-zh-CN.png` });
        await page.reload();
        await chinese.waitFor({ timeout: 10_000 });
        expect(await toggle.getAttribute("aria-pressed")).toBe("true");
        await toggle.click({ timeout: 10_000 });
        await english.waitFor();
        expect(await toggle.getAttribute("aria-pressed")).toBe("false");
      } finally {
        await browser.close();
      }
    } finally {
      await server.stop();
    }
  },
  180_000,
);
