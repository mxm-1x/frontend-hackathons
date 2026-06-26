import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1050 },
  deviceScaleFactor: 1
});

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

const result = {
  title: await page.title(),
  h1: await page.locator("h1").innerText(),
  canvasBox: await page.locator(".three-canvas canvas").boundingBox(),
  initialPrice: await page.locator('[data-price="control"]').innerText()
};

await page.selectOption("#currency", "INR");
result.inrPrice = await page.locator('[data-price="control"]').innerText();

await page.selectOption("#billing", "annual");
result.annualPrice = await page.locator('[data-price="control"]').innerText();

await page.locator(".bento-card").nth(2).hover();
await page.setViewportSize({ width: 390, height: 900 });
await page.waitForTimeout(450);

result.openAccordion = await page.locator(".accordion-item.is-open strong").innerText();
result.noHorizontalOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth <= window.innerWidth + 1
);
result.visibleHero = await page.locator(".hero-section").isVisible();

await page.screenshot({ path: "/private/tmp/frontier-bridge-mobile.png", fullPage: false });
await browser.close();

console.log(JSON.stringify(result, null, 2));
