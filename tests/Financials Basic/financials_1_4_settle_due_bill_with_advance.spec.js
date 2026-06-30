import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Use Advance To Settle Due Bill', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const billDetailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Open Bill List
  await billFrame
    .getByRole('button', {
      name: 'Bill',
      description: 'Click to view Bill'
    })
    .click();

  await page.waitForTimeout(2000);

  // Select Patient Bill
  await billFrame
    .locator('#cp_CtrlBillList1_CtrlBillList1_dvMasterListNewContainer')
   .getByText('Ruit Test')
    .first()
    .click();

  await page.waitForTimeout(3000);

  // Show Advance Payment Section
  await billDetailsFrame
    .locator('#btnHidePastPayment')
    .click();

  await page.waitForTimeout(1000);

  // Use Advance Amount
  await billDetailsFrame
    .locator('#cp_txtUseAdvPaymnt_txtAmount')
    .fill('100');

  await page.waitForTimeout(1000);

  // Save & Print
  await billDetailsFrame
    .getByRole('button', {
      name: /Save & Print/i
    })
    .click();

  await page.waitForTimeout(5000);

});