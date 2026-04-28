const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);

  // Homepage
  console.log('📸 截图首页...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/quiz-home.png', fullPage: false });
  const homeScrollWidth = await page.evaluate(() => document.body.scrollWidth);
  const homeClientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log(`首页 - scrollWidth: ${homeScrollWidth}, clientWidth: ${homeClientWidth}, 横向滚动: ${homeScrollWidth > homeClientWidth ? '❌ 有' : '✅ 无'}`);

  // Click start button
  console.log('📸 截图答题页（第1题）...');
  const startBtn = await page.$('button:has-text("开始测试")');
  if (startBtn) {
    await startBtn.click();
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: '/tmp/quiz-question.png', fullPage: false });
  const quizScrollWidth = await page.evaluate(() => document.body.scrollWidth);
  const quizClientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log(`答题页 - scrollWidth: ${quizScrollWidth}, clientWidth: ${quizClientWidth}, 横向滚动: ${quizScrollWidth > quizClientWidth ? '❌ 有' : '✅ 无'}`);

  // Answer all questions
  console.log('🖱️ 自动答题...');
  for (let i = 0; i < 12; i++) {
    const options = await page.$$('button[class*="rounded-2xl"]');
    if (options.length > 0) {
      await options[0].click();
      await page.waitForTimeout(300);
    }
  }

  // Click "查看结果" if visible
  const resultBtn = await page.$('button:has-text("查看结果")');
  if (resultBtn) {
    await resultBtn.click();
    await page.waitForTimeout(500);
  }

  console.log('📸 截图结果页...');
  await page.screenshot({ path: '/tmp/quiz-result.png', fullPage: false });
  const resultScrollWidth = await page.evaluate(() => document.body.scrollWidth);
  const resultClientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log(`结果页 - scrollWidth: ${resultScrollWidth}, clientWidth: ${resultClientWidth}, 横向滚动: ${resultScrollWidth > resultClientWidth ? '❌ 有' : '✅ 无'}`);

  await browser.close();
  console.log('✅ 截图完成，文件在 /tmp/quiz-*.png');
})();
