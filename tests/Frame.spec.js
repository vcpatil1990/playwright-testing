
const { test, expect } = require('@playwright/test');
test('Frame handling', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');
  await page.waitForTimeout(5000);
  const all_Frames = await page.frames();
  console.log("number of frames are = ", all_Frames.length);
  // Handling frame with Name and URL 
  const frame2 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_2.html' })
  await frame2.fill("//input[@name='mytext2']", "Hi team");
  // Handling frame with Name and Locator
  const frame4 = await page.frameLocator("//frame[@src='frame_4.html']");
  await frame4.locator("//input[@name='mytext4']").fill('hi pune');

  await page.waitForTimeout(5000);
})