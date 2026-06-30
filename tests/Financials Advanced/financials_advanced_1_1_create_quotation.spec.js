import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Create Quotation', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Financials').click();

  const billFrame =
    page.locator('#rwinBill').contentFrame();

  const detailsFrame =
    page.locator('#rWinBillDetails').contentFrame();

  // Create Quotation
  await billFrame
    .getByRole('button', {
      name: 'Quotation',
      description: 'Click to create New Quotation'
    })
    .click();

  await page.waitForTimeout(2000);

  // Select Patient
  await billFrame
    .getByText('Ytrer Test')
    .click();

  await page.waitForTimeout(2000);

  // Add Items
  await detailsFrame
    .getByTitle('Add Item')
    .nth(3)
    .click();

  await detailsFrame
    .getByTitle('Add Item')
    .nth(4)
    .click();

  await detailsFrame
    .locator('#btnSearchQuickClose')
    .click();

  // Item Discount
  await detailsFrame
    .locator('#DivDiscountContainerNew_1')
    .getByRole('spinbutton')
    .fill('10');

  // Bill Discount
  await detailsFrame
    .getByRole('spinbutton', { name: '₹ 0' })
    .fill('10');

  // Physician
  await detailsFrame
    .getByRole('combobox')
    .click();

  await detailsFrame
    .getByRole('option', { name: 'Avishek' })
    .click();

  // Due Date
  await detailsFrame
    .getByText('No Date Set')
    .click();

  // Save Quotation
await detailsFrame
  .locator('#btnSave')
  .click();
  await page.waitForTimeout(5000);

});