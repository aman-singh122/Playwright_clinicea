import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';

test('test', async ({ page }) => {
     await login(page);
  await page.getByText('Inventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('tab', { name: 'Clinic to Clinic' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'REQUEST Stock' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#btnAddNew').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByTitle('Add Item').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').fill('10');
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'SAVE STOCK REQUEST' }).click();
   await page.locator('#rwinInventoryList').contentFrame().getByText('Aba Beauty Lounge', { exact: true }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#dvSelectOrderSend').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'SEND STOCK' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Yes' }).click();
});