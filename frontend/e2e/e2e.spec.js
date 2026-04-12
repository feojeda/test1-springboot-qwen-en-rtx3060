const { test, expect } = require('@playwright/test');

test.describe('Playwright E2E Tests', () => {
  test('verifies frontend works with Bootstrap', async ({ page }) => {
    console.log('🧪 Starting Playwright E2E test...\n');
    
    // Navigate to the page
    console.log('📍 Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000');
    
    // Wait for Bootstrap components
    console.log('⏳ Waiting for Bootstrap components...');
    await page.waitForSelector('.card', { timeout: 15000 });
    
    // Verify page loaded
    console.log('✅ Page loaded successfully');
    
    // Check for Bootstrap classes
    const cardCount = await page.locator('.card').count();
    console.log(`✅ Found ${cardCount} Bootstrap cards`);
    
    const buttonCount = await page.locator('.btn').count();
    console.log(`✅ Found ${buttonCount} Bootstrap buttons`);
    
    // Check for ClientesList
    const clientesTitle = page.locator('.card h1');
    await expect(clientesTitle.first()).toBeVisible({ timeout: 5000 });
    console.log('✅ ClientesList component rendered');
    
    // Check for delete buttons (there are multiple)
    const deleteBtns = page.locator('.btn-danger');
    const deleteBtnCount = await deleteBtns.count();
    console.log(`✅ Found ${deleteBtnCount} delete buttons`);
    expect(deleteBtnCount).toBeGreaterThan(0);
    
    console.log('\n✨ All Playwright E2E tests passed!');
    console.log('🎉 Frontend is working correctly with Bootstrap!');
  });
});
