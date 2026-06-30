import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';

test('test', async ({ page }) => {
  await login(page);
  await page.getByText('Inventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('tab', { name: 'Clinic to Clinic' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: '⠇' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByText('SEND Stock').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByText('Set Received By').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#lblVoucherForHeader1').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByText('Set Received By').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#btnAddNew').nth(1).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByTitle('Add Item').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').fill('11');
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'SAVE SEND STOCK' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'OK' }).click();
});