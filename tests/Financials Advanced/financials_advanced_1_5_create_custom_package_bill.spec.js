import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Create Custom Package Bill', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Custom Package
  await billFrame
    .getByRole('button', { name: 'Custom Package' })
    .click();

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterPatientList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .first()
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
    .locator('#lblBillDueDateEdit')
    .click();

  // Add Items
  await detailsFrame
    .getByRole('button', { name: /Add Items/i })
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(2)
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(5)
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Quantity
  await detailsFrame
    .locator('#DivQtyContainer_1')
    .getByRole('spinbutton')
    .fill('2');

  // Refresh Total
  await detailsFrame
    .locator('#btnEditBillTotalIcon')
    .click();

  // Payment Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('32598');

  // Payment Mode
await detailsFrame
  .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
  .click();

await detailsFrame
  .getByRole('option', { name: 'Cash' })
  .click();

  // Save Package
  await detailsFrame
    .locator('#btnSave')
    .click();

  await page.waitForTimeout(3000);

  // Verify Created Package
  await billFrame
    .locator('#cp_CtrlMasterPackageList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .first()
    .click();

  // Print
  await detailsFrame
    .getByRole('button', { name: /Save & Print/i })
    .click();

  await page.waitForTimeout(5000);

});