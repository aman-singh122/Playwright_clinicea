import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Convert Quotation To Bill', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Quotation
  await billFrame
    .getByRole('button', {
      name: 'Quotation',
      description: 'Click to create New Quotation'
    })
    .click();

  await page.waitForTimeout(2000);

  // Select Patient
  await billFrame
    .getByText('Ytrer Test')
    .click();

  // Select Physician
  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Dr Michele' })
    .click();

  // Due Date
  await detailsFrame
    .getByText('No Date Set')
    .click();

  // Add Items
  await detailsFrame
    .getByTitle('Add Item')
    .nth(4)
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(2)
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Bill Discount
  await detailsFrame
    .getByRole('spinbutton', { name: /₹/ })
    .last()
    .fill('10');

  // Save Quotation
  await detailsFrame
    .locator('#btnSave')
    .click();

  await page.waitForTimeout(3000);

  // Open Quotation List
  await billFrame
    .getByRole('button', {
      name: 'Quotation',
      description: 'Click to view Quotation'
    })
    .click();

  await page.waitForTimeout(2000);

  // Open Created Quotation
await billFrame
  .locator('#cp_CtrlMasterQuotationList_dvMasterListNewContainer')
  .getByText('Ytrer Test')
  .last()
  .click();

  // Convert To Bill
  await detailsFrame
    .getByRole('button', { name: /Convert to Bill/i })
    .click();

  // Confirmation
  await detailsFrame
    .getByRole('button', {
      name: /If items are already complete/i
    })
    .click();

  // Payment Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('3057');

  // Payment Mode
  await detailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect')
    .click();

await detailsFrame
  .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
  .click();

await detailsFrame
  .getByRole('option', { name: 'Cash' })
  .click();

  await page.waitForTimeout(5000);
});