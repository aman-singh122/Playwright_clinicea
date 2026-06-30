import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Bill Discount Calculation', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Select Patient
  await billFrame
    .locator('#cp_CtrlMasterPatientList_dvMasterListNewContainer')
    .getByText('Ytrer Test')
    .click();

  // Add Items
// Add Items
await detailsFrame
  .getByRole('button', { name: /Add Items/i })
  .click();

await page.waitForTimeout(2000);

// Debug
const addItems = detailsFrame.getByTitle('Add Item');

console.log("Add Item Count:", await addItems.count());

// First visible Add Item
let clicked = 0;

for (let i = 0; i < await addItems.count(); i++) {

  if (await addItems.nth(i).isVisible().catch(() => false)) {

    console.log(`Clicking Add Item ${i}`);

    await addItems.nth(i).click();

    clicked++;

    if (clicked === 2) break;
  }
}

// Close popup
const closeBtn = detailsFrame.locator('#btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

  // Select Doctor
  await detailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect b')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Dr Michele' })
    .click();

  // Close Item Popup
  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Individual Discount (%)
  await detailsFrame
    .locator('#DivDiscountContainerNew_1')
    .getByRole('spinbutton')
    .fill('5');

  // Bill Discount Amount
  await detailsFrame
    .getByRole('spinbutton', { name: /₹/ })
    .last()
    .fill('8');

  // Open Bill Total Editor
  await detailsFrame
    .locator('#btnEditBillTotalIcon')
    .click();

  // Apply Bill Total
  await detailsFrame
    .locator('#cp_txtEditBillTotl_txtAmount')
    .press('Enter');

  await page.waitForTimeout(3000);

});