import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Take Payment To Settle Multiple Due Bills', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // New Payment
  await billFrame
    .getByRole('button', {
      name: 'Payment',
      description: 'Click to create New Payment'
    })
    .click();

  await page.waitForTimeout(2000);

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterTransactionList_dvMasterListNewContainer > div:nth-child(2) > .col-lg-12 > .lblCommon')
    .click();

  await page.waitForTimeout(2000);

  // Payment Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('16000');

  // Payment Mode
  await detailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Cash' })
    .click();

  await page.waitForTimeout(1000);

  // Save & Print
  await detailsFrame
    .getByRole('button', {
      name: /Save & Print/i
    })
    .click();

  await page.waitForTimeout(5000);

});