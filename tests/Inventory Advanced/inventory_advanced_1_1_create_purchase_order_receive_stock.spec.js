import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';


test('test', async ({ page }) => {
      await login(page);

  await page.getByText('Inventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'PURCHASE Order' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByTitle('undefined').nth(1).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByTitle('Add Item').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#btnSearchQuickClose').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Save & Print Purchase Order' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').fill('10');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Save & Print Purchase Order' }).click();
  await page.locator('#rWinPrintPreview').contentFrame().locator('#blnClosePrint').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'RECEIVE Stock' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#blnCloseVoucher').click();
  await page.locator('#rwinInventoryList').contentFrame().getByText('ABC Ltd.').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#dvViewOnly').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'More Options' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('link', { name: 'Delete Order' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Yes, delete' }).click();
});