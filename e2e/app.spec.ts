import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load and display product grid', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Sembark/);
    // Wait for products to load
    await page.waitForSelector('article', { timeout: 15000 });
    const products = page.locator('article');
    await expect(products.first()).toBeVisible();
  });

  test('should have working navbar with cart link', async ({ page }) => {
    await page.goto('/');
    const cartLink = page.getByRole('navigation').getByRole('link', { name: /cart/i });
    await expect(cartLink).toBeVisible();
  });

  test('should show category filter chips', async ({ page }) => {
    await page.goto('/');
    // Wait for categories to load
    await page.waitForSelector('button[aria-pressed]', { timeout: 10000 });
    const allChip = page.getByRole('button', { name: 'All' });
    await expect(allChip).toBeVisible();
  });

  test('should update URL when category filter applied', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('button[aria-pressed]', { timeout: 10000 });
    const chips = page.locator('button[aria-pressed]');
    const count = await chips.count();
    // Click the second chip (first category after "All")
    if (count > 1) {
      await chips.nth(1).click();
      await expect(page).toHaveURL(/category=/);
    }
  });

  test('should persist filters on back navigation', async ({ page }) => {
    await page.goto('/?category=1&sort=price_asc');
    await page.waitForSelector('article', { timeout: 15000 });
    // Navigate to a product
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);
    await page.goBack();
    await expect(page).toHaveURL(/category=1/);
    await expect(page).toHaveURL(/sort=price_asc/);
  });
});

test.describe('Product Detail Page', () => {
  test('should navigate to product detail from card', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await expect(page).toHaveURL(/\/product\/\d+\/details/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should show add to cart button', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);
    const addBtn = page.getByRole('button', { name: /add to my cart/i });
    await expect(addBtn).toBeVisible();
  });

  test('should show back to products button', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);
    const backBtn = page.getByRole('button', { name: /back/i });
    await expect(backBtn).toBeVisible();
    await backBtn.click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Cart Functionality', () => {
  test('should add item to cart and update counter', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);

    // Click Add to My Cart
    const addBtn = page.getByRole('button', { name: /add to my cart/i });
    await addBtn.click();

    // Cart counter in navbar should be 1
    await expect(page.getByLabel(/cart with 1 item/i)).toBeVisible({ timeout: 5000 });
  });

  test('should display empty cart when no items', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.getByText(/your cart is empty/i)).toBeVisible();
  });

  test('should show cart page with items after adding', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);
    await page.getByRole('button', { name: /add to my cart/i }).click();
    await page.goto('/cart');
    await expect(page.locator('ul[aria-label="Cart items"] li').first()).toBeVisible();
  });

  test('should remove item from cart', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    await page.locator('article a').first().click();
    await page.waitForURL(/\/product\//);
    await page.getByRole('button', { name: /add to my cart/i }).click();
    await page.goto('/cart');
    const removeBtn = page.getByRole('button', { name: /remove/i }).first();
    await removeBtn.click();
    await expect(page.getByText(/your cart is empty/i)).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Accessibility', () => {
  test('should have proper landmark roles', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('should have accessible product links', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });
    const firstLink = page.locator('article').first().getByRole('link');
    await expect(firstLink).toBeVisible();
  });
});
