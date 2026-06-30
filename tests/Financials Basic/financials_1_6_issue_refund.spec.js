import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Issue Refund', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Open Refund Section
  await billFrame
    .getByRole('button', { name: 'Refund' })
    .click();

  await page.waitForTimeout(2000);

  // Select First Refundable Transaction
  await billFrame
    .locator('#cp_CtrlMasterTransactionList_dvMasterListNewContainer > div > .col-lg-12 > .lblCommon')
    .first()
    .click();

  await page.waitForTimeout(2000);

  // Refund Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('50');

  // Payment Mode
  await detailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Cash' })
    .click();

  await page.waitForTimeout(1000);

  // Save Refund
  await detailsFrame
    .getByRole('button', {
      name: /Save & Print/i
    })
    .click();

  await page.waitForTimeout(5000);

});