import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Create Package Bill', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Financials
  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Package
  await billFrame
    .getByRole('button', {
      name: 'Package',
      description: 'Click to create New Package'
    })
    .click();

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterPatientList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .first()
    .click();

  // Physician
  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Avishek' })
    .click();

  // Due Date (optional)
  await detailsFrame
    .locator('#lblBillDueDateEdit')
    .click();

  // Add Package Item
  await detailsFrame
    .getByRole('button', { name: /Add Items/i })
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(2)
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Payment Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('3000');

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

  await page.waitForTimeout(5000);
});