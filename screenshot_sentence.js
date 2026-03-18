const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  
  // Wait for the page to load and click the right arrow to go to sentence page
  await page.waitForSelector('button[aria-label="Next"]');
  await page.click('button[aria-label="Next"]');
  await page.waitForTimeout(1000);
  
  await page.screenshot({ path: 'screenshot_sentence.png', fullPage: false });
  await browser.close();
})();
