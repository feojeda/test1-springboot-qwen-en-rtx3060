const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });

  // Add custom script to test fetch
  await page.evaluateOnNewDocument(() => {
    window.testFetch = async () => {
      console.log('=== Fetch Test ===');
      console.log('Starting fetch...');
      try {
        const response = await fetch('http://localhost:8080/');
        console.log('Fetch completed!');
        console.log('Status:', response.status);
        console.log('Headers:', Object.fromEntries(response.headers.entries()));
        const text = await response.text();
        console.log('Response text:', text);
        return { success: true, status: response.status, text };
      } catch (err) {
        console.error('Fetch error:', err.message);
        return { success: false, error: err.message };
      }
    };
  });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Wait for the API call to happen
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Call the test function
  const result = await page.evaluate(() => window.testFetch());
  console.log('Test result:', JSON.stringify(result));
  
  await browser.close();
})();
