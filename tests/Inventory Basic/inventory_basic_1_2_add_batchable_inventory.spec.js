import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';


test('test', async ({ page }) => {

     await login(page);
     
  await page.getByText('Inventory', { exact: true }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Inventory', exact: true }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'New Inventory' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('textbox', { name: 'Required' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('textbox', { name: 'Required' }).fill('glycime gp -4mg');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#dvIsBatchMaintenance').getByText('Off').click();
  await page.locator('#rwinInventoryList')
  .contentFrame()
  .locator('iframe')
  .contentFrame()
  .getByTitle('Increase Inventory')
  .click();

await page.waitForTimeout(1500);

const batchFrame = page
  .locator('#rwinInventoryList')
  .contentFrame()
  .locator('iframe')
  .contentFrame()
  .locator('#InvBatchDetails')
  .contentFrame();

await batchFrame
  .locator('#txtBatchRefrnc')
  .waitFor({ state: 'visible', timeout: 10000 });

 batchFrame = page
  .frameLocator('#rwinInventoryList iframe')
  .frameLocator('#InvBatchDetails');

await batchFrame
  .locator('#txtBatchRefrnc')
  .fill('GLC2897');

  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtAddedNewQtyNew_txtNumber').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtAddedNewQtyNew_txtNumber').fill('20');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().getByRole('textbox', { name: 'GST-18 - 18%' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('b').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtCtrlBuyingPrice_txtAmount').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtCtrlBuyingPrice_txtAmount').fill('200');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtCtrlSellingPriceBeforeTax_txtAmount').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtCtrlSellingPriceBeforeTax_txtAmount').fill('260');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().locator('#cp_CtrlInvBatchDetails2_txtCtrlSellingPriceAfterTax_txtAmount').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#InvBatchDetails').contentFrame().getByRole('button', { name: 'SAVE' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#cp_txtCtrlTargetQty_txtNumber').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#cp_txtCtrlTargetQty_txtNumber').fill('4');
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().locator('#cp_ddlCategory_pnlDropdownSelect > .select2 > .selection > .select2-selection > .select2-selection__arrow > b').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('option', { name: 'All Rx' }).click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByTitle('Add Iventory Category').click();
  await page.locator('#rwinInventoryList').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'SAVE' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('searchbox', { name: 'Search by Name, SKU, Code' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('searchbox', { name: 'Search by Name, SKU, Code' }).press('ControlOrMeta+V');
  await page.locator('#rwinInventoryList').contentFrame().getByRole('searchbox', { name: 'Search by Name, SKU, Code' }).fill('glycime gp -2mg');
  await page.locator('#rwinInventoryList').contentFrame().locator('#btnSearchInventory').click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: '⠇' }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByText('Delete', { exact: true }).click();
  await page.locator('#rwinInventoryList').contentFrame().getByRole('button', { name: 'Yes, delete' }).click();
});