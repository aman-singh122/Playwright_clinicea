import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Reconcile Non Batchable Inventory', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Inventory
  await page.getByText('Inventory', { exact: true }).click();

  const inventoryFrame =
    page.locator('#rwinInventoryList').contentFrame();

  // Click + button
  await inventoryFrame
    .getByRole('button')
    .filter({ hasText: /^$/ })
    .nth(2)
    .click();

  // Increase Quantity
  await inventoryFrame
    .locator('#cp_CtrlAddStock1_txtIncreaseStock_txtNumber')
    .fill('4');

  // Save Increase
  await inventoryFrame
    .getByRole('button', { name: /SAVE/i })
    .first()
    .click();

  // Click - button
  await inventoryFrame
    .getByRole('button')
    .filter({ hasText: /^$/ })
    .nth(1)
    .click();

  // Reduce Quantity
  await inventoryFrame
    .locator('#cp_CtrlReduceStock1_txtReduceStockNew_txtNumber')
    .fill('4');

  // Select Reason
  await inventoryFrame
    .getByRole('combobox')
    .filter({ hasText: /^$/ })
    .click();

  await inventoryFrame
    .getByRole('option', { name: 'Disposed' })
    .click();

  // Save Reduce
  await inventoryFrame
    .getByRole('button', { name: /SAVE/i })
    .first()
    .click();

  // Open Inventory Details
  await inventoryFrame
    .locator('#DivInventoryGridList')
    .getByText('[Petty Cash] Note Books[200]')
    .click();

  const detailsFrame =
    inventoryFrame
      .locator('iframe')
      .contentFrame();

  // Transactions
  await detailsFrame
    .getByRole('button', { name: /Transactions/i })
    .click();

});