import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Reconcile Batchable Inventory', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Inventory
  await page.getByText('Inventory', { exact: true }).click();

  const inventoryFrame =
    page.locator('#rwinInventoryList').contentFrame();

  // ---------------- Increase Stock ----------------

  // Select Batch
  await inventoryFrame
    .locator('.col-lg-8 > .select2 > .selection > .select2-selection > .select2-selection__arrow > b')
    .click();

  await inventoryFrame
    .getByRole('option', { name: 'asd1234' })
    .click();

  // Increase Quantity
  await inventoryFrame
    .locator('#cp_CtrlAddStock1_txtIncreaseStock_txtNumber')
    .click();

  await inventoryFrame
    .locator('#cp_CtrlAddStock1_txtIncreaseStock_txtNumber')
    .fill('4');

  // Save
  await inventoryFrame
    .getByRole('button', { name: 'SAVE' })
    .click();

  // ---------------- Reduce Stock ----------------

  // Select Batch
  await inventoryFrame
    .locator('#cp_CtrlReduceStock1_ddlReduceBatchNo_pnlComboContainer > .select2 > .selection > .select2-selection > .select2-selection__arrow')
    .click();

  await inventoryFrame
    .getByRole('option', { name: 'asd1234' })
    .click();

  // Reduce Quantity
  await inventoryFrame
    .locator('#cp_CtrlReduceStock1_txtReduceStockNew_txtNumber')
    .click();

  await inventoryFrame
    .locator('#cp_CtrlReduceStock1_txtReduceStockNew_txtNumber')
    .fill('4');

  // Save
  await inventoryFrame
    .getByRole('button', { name: 'SAVE' })
    .click();

});