const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('Starting headless browser test...');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
  });

  const page = await browser.newPage();

  // Enable console logging
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.error('PAGE ERROR:', err));

  // Set viewport
  await page.setViewport({ width: 1280, height: 720 });

  // Navigate to React app
  console.log('Loading React app...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Wait for content to load
  await page.waitForSelector('.card', { timeout: 10000 });
  console.log('Page loaded successfully');

  // Take initial screenshot
  console.log('Taking screenshot...');
  await page.screenshot({
    path: path.join(__dirname, 'screenshot_initial.png'),
    fullPage: true
  });
  console.log('✅ Initial screenshot saved: screenshot_initial.png');

  // Click button to trigger API call
  console.log('Clicking button...');
  const button = await page.$('button');
  if (button) {
    await button.click();
    console.log('Button clicked');
    
    // Wait and check for any errors
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Check all elements
    const card = await page.$('.card');
    const buttonEl = await page.$('button');
    const responseEl = await page.$('.response');
    const errorEl = await page.$('.error');
    
    console.log('Card exists:', card !== null);
    console.log('Button exists:', buttonEl !== null);
    console.log('Response exists:', responseEl !== null);
    console.log('Error exists:', errorEl !== null);
    
    if (buttonEl) {
      const btnText = await page.evaluate(el => el.textContent, buttonEl);
      console.log('Button text:', btnText);
    }
    
    if (responseEl) {
      const respText = await page.evaluate(el => el.textContent, responseEl);
      console.log('Response text:', respText);
    }
    
    if (errorEl) {
      const errText = await page.evaluate(el => el.textContent, errorEl);
      console.log('Error text:', errText);
    }
  } else {
    console.log('❌ Button not found!');
  }

  // Take screenshot with current state
  await page.screenshot({
    path: path.join(__dirname, 'screenshot_debug.png'),
    fullPage: true
  });
  console.log('✅ Debug screenshot saved: screenshot_debug.png');

  await browser.close();
  console.log('\n✅ Test completed!');
})();
