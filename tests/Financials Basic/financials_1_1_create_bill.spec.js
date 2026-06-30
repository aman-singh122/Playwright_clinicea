import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Create Bill', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Financials
  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const billDetailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  await page.waitForTimeout(3000);

  // Select Patient
  await billFrame
   .getByText('Ytrer Test')
    .first()
    .click();

  await page.waitForTimeout(3000);

  // Add Item
  await billDetailsFrame
    .getByRole('button', { name: /Add Items/i })
    .click();

  await page.waitForTimeout(2000);

const addItems = billDetailsFrame.getByTitle('Add Item');

console.log("Add Item Count:", await addItems.count());

for (let i = 0; i < await addItems.count(); i++) {

    console.log(
        i,
        await addItems.nth(i).isVisible().catch(() => false)
    );

}

  await page.waitForTimeout(2000);

  await billDetailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  await page.waitForTimeout(2000);

  // Payment Amount
  await billDetailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('50');

  // Payment Mode
// Payment Mode
await billDetailsFrame
  .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
  .click();

await page.waitForTimeout(1000);

await billDetailsFrame
  .getByRole('option', { name: 'Cash' })
  .click();

  await billDetailsFrame
  .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
  .click({ force: true });

  await page.waitForTimeout(1000);

  // Consultant
  await billDetailsFrame
    .locator('#cp_ddlConsultdBy_pnlDropdownSelect')
    .click();

  await billDetailsFrame
    .getByRole('option', { name: 'Account User' })
    .click();

  await page.waitForTimeout(1000);

  // Save Bill
  await billDetailsFrame
    .getByRole('button', { name: /Save & Print/i })
    .click();

  await page.waitForTimeout(5000);

});