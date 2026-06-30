import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Add Batch To Existing Inventory', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Inventory
  await page.getByText('Inventory', { exact: true }).click();

  const inventoryFrame =
    page.locator('#rwinInventoryList').contentFrame();

  // Open Inventory Details
  await inventoryFrame
    .getByText('(paracetamol)')
    .click();

  const detailsFrame =
    inventoryFrame
      .locator('iframe')
      .contentFrame();


  // Increase Inventory
  await detailsFrame
    .getByTitle('Increase Inventory')
    .click();

  // Add New Batch
  await detailsFrame
    .locator('#cp_CtrlAddStock1_btnAddNewBatchNo')
    .click();

  const batchFrame =
    detailsFrame
      .locator('#InvBatchDetails')
      .contentFrame();

  // Batch Reference
  await batchFrame
    .locator('#txtBatchRefrnc')
    .fill('asd1234');

  // Quantity
  await batchFrame
    .locator('#cp_CtrlInvBatchDetails2_txtAddedNewQtyNew_txtNumber')
    .fill('20');

  // Buying Price
  await batchFrame
    .locator('#cp_CtrlInvBatchDetails2_txtCtrlBuyingPrice_txtAmount')
    .fill('200');

  // Selling Price Before Tax
  await batchFrame
    .locator('#cp_CtrlInvBatchDetails2_txtCtrlSellingPriceBeforeTax_txtAmount')
    .fill('260');

  // Click Selling Price After Tax (Auto Calculate)
  await batchFrame
    .locator('#cp_CtrlInvBatchDetails2_txtCtrlSellingPriceAfterTax_txtAmount')
    .click();

  // Save Batch
  await batchFrame
    .getByRole('button', { name: /SAVE/i })
    .click();

  // Close Success Popup
  await detailsFrame
    .locator('#cp_CtrlAddStock1_CloseFeedBack')
    .click();



});