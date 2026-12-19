// Renders resume/resume.html to public/Komalpreet-Kaur-Resume.pdf.
// Needs Playwright with Chromium (npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`file://${path.join(root, 'resume', 'resume.html')}`, { waitUntil: 'networkidle' });
  await page.pdf({ path: path.join(root, 'public', 'Komalpreet-Kaur-Resume.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('Wrote public/Komalpreet-Kaur-Resume.pdf');
})();
