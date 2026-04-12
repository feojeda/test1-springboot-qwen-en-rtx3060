const { chromium } = require('playwright');

async function main() {
  console.log('🧪 Starting manual browser test...\n');
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    console.log(`[${msg.type()}] ${msg.text()}`);
  });
  
  page.on('pageerror', err => {
    console.error(`[Page Error] ${err.message}`);
  });
  
  console.log('📍 Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000');
  
  console.log('\n📊 Checking page content...\n');
  
  await page.waitForSelector('.card', { timeout: 10000 });
  
  // Check for errors in DOM
  const errors = await page.evaluate(() => {
    const errors = [];
    
    if (!document.querySelector('.btn-primary')) {
      errors.push('❌ Bootstrap btn-primary not found');
    }
    
    if (!document.querySelector('.card h1')) {
      errors.push('❌ Card h1 not found');
    }
    
    if (!document.querySelector('.table')) {
      errors.push('❌ Bootstrap table not found');
    }
    
    if (!document.querySelector('input[type="text"][placeholder*="Buscar"]')) {
      errors.push('❌ Search input not found');
    }
    
    return errors;
  });
  
  if (errors.length > 0) {
    console.log('❌ Errors found:');
    errors.forEach(err => console.log(`   ${err}`));
  } else {
    console.log('✅ No errors found in DOM');
  }
  
  console.log('\n📊 Page Structure:');
  const h1Count = await page.evaluate(() => document.querySelectorAll('h1').length);
  const cardCount = await page.evaluate(() => document.querySelectorAll('.card').length);
  const btnCount = await page.evaluate(() => document.querySelectorAll('.btn').length);
  const tableCount = await page.evaluate(() => document.querySelectorAll('.table').length);
  
  console.log(`   H1 elements: ${h1Count}`);
  console.log(`   Cards: ${cardCount}`);
  console.log(`   Buttons: ${btnCount}`);
  console.log(`   Tables: ${tableCount}`);
  
  // Check console for errors
  console.log('\n📊 Console check completed...');
  
  await page.screenshot({ path: '/Users/franciscoojeda/test1/frontend/e2e/screenshot_playwright.png' });
  console.log('\n📸 Screenshot saved: e2e/screenshot_playwright.png');
  
  await browser.close();
  console.log('\n✅ Manual test completed!');
}

main().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
