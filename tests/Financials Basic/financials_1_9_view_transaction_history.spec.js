import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('View Transaction History Of A Patient', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  // Open Transaction History
  await billFrame
    .getByRole('button', { name: 'Tx History' })
    .click();

  await page.waitForTimeout(2000);

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterTransactionList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .click();

  await page.waitForTimeout(3000);

  const historyFrame =
    page.locator('#pnlPatTransactionHistory iframe').contentFrame();

  // Print Transaction History
  await historyFrame
    .getByRole('button', { name: 'Print' })
    .click();

  await page.waitForTimeout(1000);

  await historyFrame
    .getByText('Print without Comments')
    .click();

  await page.waitForTimeout(5000);

});