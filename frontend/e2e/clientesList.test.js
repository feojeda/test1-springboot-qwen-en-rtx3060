const { test, expect } = require('@playwright/test');

test.describe('Frontend ClientesList', () => {
  test('verifies page loads and shows client list', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Wait for Bootstrap components to load
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Verify the page loads
    // Note: There are 5 h1 elements (Spring Boot API, Crear Cliente, Listado de Clientes, etc.)
    const h1Count = await page.locator('h1').count();
    console.log(`Found ${h1Count} h1 elements`);
    expect(h1Count).toBeGreaterThan(0);
    
    // Verify Bootstrap components are loaded
    const cards = await page.locator('.card').count();
    console.log(`Found ${cards} cards`);
    expect(cards).toBeGreaterThan(0);
    
    console.log('✅ Page loaded successfully with Bootstrap components');
  });

  test('verifies Bootstrap classes are present', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Check for Bootstrap classes
    const hasBootstrapCards = await page.locator('.card').count();
    expect(hasBootstrapCards).toBeGreaterThan(0);
    
    const hasBootstrapButtons = await page.locator('.btn').count();
    expect(hasBootstrapButtons).toBeGreaterThan(0);
    
    console.log('✅ Bootstrap classes found:', hasBootstrapCards, 'cards,', hasBootstrapButtons, 'buttons');
  });

  test('verifies ClientesList component renders', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Verify ClientesList header
    const clientesTitle = await page.locator('h1:has-text("Listado de Clientes")').first();
    await expect(clientesTitle).toBeVisible({ timeout: 5000 });
    
    console.log('✅ ClientesList component rendered');
  });

 test('verifies Bootstrap table structure', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Check for table structure - look for the table in the client list
    const hasTable = await page.locator('.card .table').count();
    console.log('Tables in card:', hasTable);
    expect(hasTable).toBeGreaterThan(0);
    
    const hasTableHeader = await page.locator('.card thead').count();
    console.log('Table headers found:', hasTableHeader);
    expect(hasTableHeader).toBeGreaterThan(0);
    
    console.log('✅ Bootstrap table structure verified');
  });

  test('verifies delete buttons are present', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Check for delete buttons in the table
    const deleteBtns = page.locator('.btn-danger');
    const deleteBtnCount = await deleteBtns.count();
    console.log('Delete buttons found:', deleteBtnCount);
    expect(deleteBtnCount).toBeGreaterThan(0);
    
    console.log('✅ Delete buttons found');
  });

  test('verifies search input is present', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Check for search input
    const searchInput = page.locator('input[type="text"][placeholder*="Buscar"]');
    await expect(searchInput).toBeVisible({ timeout: 5000 });
    
    console.log('✅ Search input found');
  });

  test('verifies responsive layout on mobile', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Verify cards are visible on mobile
    const cards = await page.locator('.card').count();
    expect(cards).toBeGreaterThan(0);
    
    console.log('✅ Responsive layout verified on mobile');
  });

  test('verifies client form is present', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Check for Create Client form
    const createClientTitle = await page.locator('h1:has-text("Crear Cliente")').first();
    await expect(createClientTitle).toBeVisible({ timeout: 5000 });
    
    console.log('✅ Create Client form present');
  });
});
