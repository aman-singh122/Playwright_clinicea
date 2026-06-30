import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Cancel Bill And Payment', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Bill
  await billFrame
    .getByText('Wetah Test')
    .first()
    .click();

  await detailsFrame
    .getByRole('button', { name: 'Add Items' })
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(2)
    .click();

  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Dr. Amula Rayan' })
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('1299');

  await detailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Cash' })
    .click();

  await detailsFrame
    .getByRole('button', { name: /Save & Print/i })
    .click();

  // Close Print Preview
  const printFrame =
    page.locator('#rWinPrintPreview').contentFrame();

  await printFrame
    .locator('#blnClosePrint')
    .click();

  await page.waitForTimeout(3000);

  // Open Bill List
  await billFrame
    .getByRole('button', {
      name: 'Bill',
      description: 'Click to view Bill'
    })
    .click();

  await billFrame
    .locator('#cp_CtrlBillList1_CtrlBillList1_dvMasterListNewContainer')
    .getByText('Wetah Test')
    .first()
    .click();

  // Cancel Bill
  await detailsFrame
    .locator('#btnHidePastPayment')
    .click();

  await detailsFrame
    .getByRole('button', { name: /More Options/i })
    .click();

  await detailsFrame
    .getByRole('link', { name: 'Cancel Bill' })
    .click();

  await detailsFrame
    .locator('#txtComments')
    .fill('wrong bill made.');

  await detailsFrame
    .getByRole('button', { name: /Cancel Bill/i })
    .click();

  await page.waitForTimeout(3000);

  // Open Payment List
  await billFrame
    .getByRole('button', {
      name: 'Payment',
      description: 'Click to view Payment'
    })
    .click();

  await billFrame
    .locator('#cp_CtrlMasterPaymentList_dvMasterListNewContainer')
    .getByText('Wetah Test')
    .first()
    .click();

  // Cancel Payment
  await detailsFrame
    .getByRole('button', { name: /More Options/i })
    .click();

  await detailsFrame
    .getByRole('link', { name: 'Cancel Payment' })
    .click();

  await detailsFrame
    .locator('#txtComments')
    .fill('wrong bill payment');

  await detailsFrame
    .getByRole('button', { name: /Cancel Payment/i })
    .click();

});