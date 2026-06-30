import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';

test('test', async ({ page }) => {

     await login(page);
  await page.getByText('Inventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('tab', { name: 'Clinic to Clinic' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'RECEIVE Stock' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('textbox', { name: 'Enter Reference No' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('textbox', { name: 'Enter Reference No' }).fill('ABC123');
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#btnAddNew').nth(1).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Add Items' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByTitle('Add Item').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#btnSearchQuickClose').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'SAVE RECEIVE STOCK' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'OK' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Authorisation' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#AuthorisationScreen').contentFrame().getByRole('button', { name: 'Approve' }).first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#AuthorisationScreen').contentFrame().getByPlaceholder('Enter Qty').first().click();
  await page.locator('#rwinInventoryList').contentFrame().locator('#AuthorisationScreen').contentFrame().getByPlaceholder('Enter Qty').first().fill('1');
  await page.locator('#rwinInventoryList').contentFrame().locator('#AuthorisationScreen').contentFrame().getByRole('button', { name: 'Approve' }).first().click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Stock Movement' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('tab', { name: 'Clinic to Clinic' }).click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('div:nth-child(3) > .col-lg-11 > div > .lblCommon.lblListPrimaryValue > .home').click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#dvSelectOrderReceive').click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'RECEIVE STOCK & Close' }).click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().locator('#divOnlyInputQtyFull_1').getByRole('spinbutton').fill('1');
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'RECEIVE STOCK & Close' }).click();
//   await page.locator('#rwinInventoryList').contentFrame().locator('#dvrwinVoucherContainer iframe').contentFrame().getByRole('button', { name: 'Yes' }).click();
});