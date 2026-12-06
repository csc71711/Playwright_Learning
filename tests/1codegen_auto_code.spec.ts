import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('tshirts for men');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByText('Sort by:Featured').click();
  await page.getByRole('option', { name: 'Best Sellers' }).click();
  await page.locator('#a-autoid-104-announce').click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('link', { name: 'Amazon.in' }).click();
});