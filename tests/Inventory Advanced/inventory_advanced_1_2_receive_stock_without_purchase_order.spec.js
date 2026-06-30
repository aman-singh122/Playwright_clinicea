import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
test('test', async ({ page }) => {
      await login(page);

  await page.getByText('Inventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'RECEIVE Stock' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByTitle('undefined').nth(1).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('textbox', { name: 'Enter Reference No' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('textbox', { name: 'Enter Reference No' }).fill('ABC123');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByTitle('Add Item').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#btnSearchQuickClose').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').fill('11');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Save & Print Receive Stock' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'OK' }).click();
});