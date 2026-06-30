import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Purchase Gift Card', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Gift Card
  await billFrame
    .getByRole('button', {
      name: 'Gift Card',
      description: 'Click to create New Gift Card'
    })
    .click();

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterPatientList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .first()
    .click();

  // Consultant
  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect')
    .click();

  await detailsFrame
    .getByRole('option', {
      name: 'Arun Mukherjee'
    })
    .click();

  // Due Date
  await detailsFrame
    .getByText('No Date Set')
    .click();

  // Add First Gift Card Item
  await detailsFrame
    .getByRole('button', {
      name: /Add Items/i
    })
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .first()
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Add Second Item
  await detailsFrame
    .getByRole('button', {
      name: /Add Items/i
    })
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

  // First Save
  await detailsFrame
    .locator('#btnSave')
    .click();

  await page.waitForTimeout(2000);

  // Payment Mode
  await detailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();


  await detailsFrame
    .getByRole('option', {
      name: 'Cash'
    })
    .click();


  // Final Save
  await detailsFrame
    .locator('#btnSave')
    .click();


  await page.waitForTimeout(5000);

});