import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Reconcile Non Batchable Inventory', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Inventory Module
  await page
    .getByText('Inventory')
    .click();

  const inventoryFrame =
    page.locator('#rwinInventoryList').contentFrame();

  // Open Inventory List
  await inventoryFrame
    .getByRole('button', {
      name: 'Inventory',
      exact: true
    })
    .click();

  // Create New Inventory
  await inventoryFrame
    .getByRole('button', {
      name: /New Inventory/i
    })
    .click();

  const detailsFrame =
    inventoryFrame
      .locator('iframe')
      .contentFrame();

  // Inventory Name
  await detailsFrame
    .getByRole('textbox', {
      name: 'Required'
    })
    .fill('Ampicillin injection 500mg');

  // Increase Inventory
  await detailsFrame
    .getByTitle('Increase Inventory')
    .click();

  // Quantity
  await detailsFrame
    .locator('#cp_CtrlAddStock1_txtIncreaseStock_txtNumber')
    .fill('10');

  // Save Stock
  await detailsFrame
    .locator('#rwinIncreaseStock')
    .getByText('SAVE')
    .click();

  // Target Level
  await detailsFrame
    .locator('#cp_txtCtrlTargetQty_txtNumber')
    .fill('3');

  // Buying Price
  await detailsFrame
    .locator('#cp_txtCtrlBuyingPrice_txtAmount')
    .fill('200');

  // Selling Price Before Tax
  await detailsFrame
    .locator('#cp_txtCtrlSellingPriceBeforeTax_txtAmount')
    .fill('260');

  // Click Selling Price After Tax
  await detailsFrame
    .locator('#cp_txtCtrlSellingPriceAfterTax_txtAmount')
    .click();

  // Select Category
  await detailsFrame
    .locator('#cp_ddlCategory_pnlDropdownSelect > .select2 > .selection > .select2-selection > .select2-selection__arrow > b')
    .click();

  await detailsFrame
    .getByRole('option', {
      name: 'Anik',
      exact: true
    })
    .click();

  // Add Inventory Category
  await detailsFrame
    .getByTitle('Add Iventory Category')
    .click();

  // Save Inventory
  await detailsFrame
    .getByRole('button', {
      name: /SAVE/i
    })
    .click();

  await page.waitForTimeout(3000);

  // Search Inventory
  await inventoryFrame
    .getByRole('searchbox', {
      name: 'Search by Name, SKU, Code'
    })
    .fill('Ampicillin injection 500mg');

  await inventoryFrame
    .locator('#btnSearchInventory')
    .click();

  await page.waitForTimeout(2000);

  // Delete Inventory
  await inventoryFrame
    .getByRole('button', {
      name: '⠇'
    })
    .click();

  await inventoryFrame
    .getByText('Delete', {
      exact: true
    })
    .click();

  await inventoryFrame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(3000);

});