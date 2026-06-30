import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Accept Payment In Due Bill', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const billDetailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Open Patient
  await billFrame
    .getByText('Ytrer Test')
    .first()
    .click();

  await page.waitForTimeout(3000);

  // Select Consultant
// Open Add Items
await billDetailsFrame
  .getByRole('button', { name: /Add Items/i })
  .click();

await page.waitForTimeout(2000);

// Service tab (agar available ho)
const serviceBtn = billDetailsFrame.getByRole('button', { name: 'Service' });

if (await serviceBtn.count() > 0) {
  await serviceBtn.click();
  await page.waitForTimeout(1000);
}

// Select Consultant
await billDetailsFrame
  .locator('#cp_ddlConsultdBy_pnlDropdownSelect')
  .getByLabel('')
  .click();

await billDetailsFrame
  .getByRole('option', { name: 'Avishek' })
  .click();

await page.waitForTimeout(1000);

// Add Item
await billDetailsFrame
  .getByTitle('Add Item')
  .nth(2)
  .click();



await page.waitForTimeout(2000);

// Debug

// Close popup
const closeBtn = billDetailsFrame.locator('#btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

  // Partial Payment
  await billDetailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('800');

  await billDetailsFrame
    .locator('#btnSave')
    .click();

  // Payment Mode
  await billDetailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();

  await billDetailsFrame
    .getByRole('option', { name: 'Cash' })
    .click();

  await billDetailsFrame
    .locator('#btnSave')
    .click();

  await page.waitForTimeout(5000);

  // Open Due Bill
  await billFrame
    .getByText('Ytrer Test')
    .first()
    .click();

  await page.waitForTimeout(3000);

  // Accept Remaining Payment
  await billDetailsFrame
    .locator('#btnHidePastPayment')
    .click();

  await billDetailsFrame
    .getByRole('button', { name: /Accept New Payment/i })
    .click();

  await billDetailsFrame
    .locator('#cp_txtPaidAmont_txtAmount')
    .fill('1088');

  // Payment Mode
  await billDetailsFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect b')
    .click();

  await billDetailsFrame
    .getByRole('option', { name: 'Cash' })
    .click();

  await billDetailsFrame
    .getByRole('button', { name: /Save & Print/i })
    .click();

  await page.waitForTimeout(3000);

  // Close Print Preview
  const printFrame =
    page.locator('#rWinPrintPreview').contentFrame();

  await printFrame
    .locator('#blnClosePrint')
    .click();

  await page.waitForTimeout(3000);

  // Delete Bill (Cleanup)
  await billFrame
    .getByRole('button', {
      name: 'Bill',
      description: 'Click to view Bill'
    })
    .click();

  await billFrame
    .getByText('Ytrer Test')
    .first()
    .click();

  await page.waitForTimeout(3000);

  await billDetailsFrame
    .getByRole('button', { name: /More Options/i })
    .click();

  await billDetailsFrame
    .getByRole('link', { name: /Delete/i })
    .click();

  await billDetailsFrame
    .getByRole('button', { name: /Delete Bill/i })
    .click();

});