import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Cancel Package', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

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
    .getByText('Ruit Test')
    .first()
    .click();

  // Add Package Item
  await detailsFrame
    .getByRole('button', { name: /Add Items/i })
    .click();

  await detailsFrame
    .locator('div:nth-child(7) > .col-lg-5 > .col-lg-4 > .btnCommon')
    .click();

  // Select Consultant
  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Dr Michele' })
    .click();

  // Due Date
  await detailsFrame
    .locator('#lblBillDueDateEdit')
    .click();

  // Close Item Search
  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Payment Amount
  await detailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('400');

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

  // Open Package List
  await billFrame
    .getByRole('button', {
      name: 'Package',
      description: 'Click to view Package'
    })
    .click();

  // Open Created Package
  await billFrame
    .locator('#cp_CtrlMasterPackageList_dvMasterListNewContainer')
    .getByText('Ruit Test')
    .first()
    .click();

  // Cancel Package
  await detailsFrame
    .getByRole('button', { name: 'More Options' })
    .click();

  await detailsFrame
    .getByRole('link', { name: 'Cancel Package' })
    .click();

  // Confirm Cancel
  await detailsFrame
    .getByText('Cancel Package(s)')
    .first()
    .click();

  await page.waitForTimeout(5000);

});