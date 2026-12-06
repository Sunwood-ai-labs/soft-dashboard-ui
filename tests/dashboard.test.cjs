const assert = require("node:assert/strict");
const test = require("node:test");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const source = process.env.DEMO_URL || pathToFileURL(
  path.resolve(__dirname, "../skills/soft-dashboard-ui/assets/dashboard.html")
).href;

test("task completion keeps the summary and chart in step", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 930 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(source);
    const progress = page.locator("#progress");
    const chart = page.locator("#chart li");
    assert.equal(await progress.innerText(), "58%");
    assert.equal(await chart.count(), 7);
    assert.equal(await page.getByRole("checkbox").count(), 5);
    await page.getByRole("button", { name: "直近4週" }).click();
    assert.equal(await progress.innerText(), "59%");
    assert.equal(await chart.count(), 4);

    await page.getByRole("button", { name: "未完了", exact: true }).click();
    assert.equal(await page.getByRole("checkbox").count(), 3);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const task = page.getByRole("checkbox", { name: /展示紹介の原稿/ });
    assert.ok(await task.evaluate(input => input.matches(":focus-visible")));
    await page.keyboard.press("Space");
    assert.equal(await page.getByRole("checkbox").count(), 2);
    assert.equal(await progress.innerText(), "63%");
    assert.equal(await page.locator("#review-count").innerText(), "3");
    assert.equal(await chart.last().locator(".chart-value").innerText(), "3");

    await page.reload();
    assert.equal(await task.isChecked(), true);
    assert.equal(await progress.innerText(), "67%");
    await page.getByRole("link", { name: "タスク", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("[aria-current=location]").hash === "#tasks");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
});

test("the phone layout fits and can be filtered by touch", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });
    page.setDefaultTimeout(5000);
    await page.goto(source);
    const layout = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      getComputedStyle(document.querySelector(".rail")).flexDirection
    ]);
    assert.deepEqual(layout, [390, "row"]);
    await page.getByRole("button", { name: "完了", exact: true }).tap();
    assert.equal(await page.getByRole("checkbox", { checked: true }).count(), 2);
    await page.getByRole("button", { name: "直近4週" }).tap();
    assert.equal(await page.locator("#progress").innerText(), "59%");
  } finally {
    await browser.close();
  }
});

test("the English dashboard uses English labels and the same task behavior", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    page.setDefaultTimeout(5000);
    const url = process.env.DEMO_EN_URL || new URL("?lang=en", source).href;
    await page.goto(url);
    await page.getByRole("heading", { name: "Exhibition website progress", exact: true }).waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.getByText("Sample data", { exact: true }).count(), 1);
    assert.equal(await page.getByRole("heading", { name: "Completed tasks over time" }).count(), 1);
    assert.doesNotMatch(await page.locator("body").innerText(), /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    await page.getByRole("button", { name: "Last 4 weeks", exact: true }).tap();
    assert.equal(await page.locator("#progress").innerText(), "59%");
    await page.getByRole("button", { name: "Open", exact: true }).tap();
    await page.getByRole("checkbox", { name: /Finalize exhibition copy/ }).tap();
    assert.equal(await page.locator("#progress").innerText(), "63%");
    await page.getByRole("link", { name: "Japanese", exact: true }).click();
    await page.getByRole("heading", { name: "展示会サイトの進行", exact: true }).waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "ja");
    assert.equal(await page.getByRole("checkbox", { name: /展示紹介の原稿/ }).isChecked(), true);
  } finally {
    await browser.close();
  }
});
