import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testPatient } from '../../data/patientData.js';
import { testData } from '../../data/testData.js';

test('Bill From Calendar', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(6)')
    .click();

  await page.waitForTimeout(2000);

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
    .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(3000);

  // Add Service
 // Add Service
await frame
  .getByText(testData.addService)
  .click();

await page.waitForTimeout(2000);

// Select Service Tab
await frame
  .getByRole('button', { name: 'Service' })
  .click();

await page.waitForTimeout(1000);

// Add Item
await frame
  .getByTitle('Add Item')
  .nth(3)
  .click();

await page.waitForTimeout(1000);

// Close Popup
const closeBtn = frame.locator('#pnlBillItemSearch #btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

await page.waitForTimeout(1000);

  // Save Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Billing
  await frame
    .getByRole('button', { name: '₹' })
    .click();

  const billFrame =
    page.locator('#rWinBillDetails').contentFrame();

  await page.waitForTimeout(5000);

  // Click Remaining Amount (₹50)
  await billFrame
    .locator('#lblCalculatedDue')
    .click();

  await page.waitForTimeout(2000);

  // Select Payment Mode = Cash
  await billFrame
    .locator('#cp_ddlPaymentMod_pnlDropdownSelect')
    .click();

  await page.waitForTimeout(2000);

  await billFrame
    .getByRole('option', { name: 'Cash' })
    .click();

    // please if stucked then click on that cheque dropdown

  await page.waitForTimeout(2000);

  // Save & Print
  await billFrame
    .getByRole('button', {
      name: /Save & Print/i
    })
    .click({ force: true });

  await page.waitForTimeout(5000);

  // Close Print Preview
  const printFrame =
    page.locator('#rWinPrintPreview').contentFrame();

  await printFrame
    .locator('#blnClosePrint')
    .click();

  await page.waitForTimeout(3000);

  // Delete Appointment
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(2000);

  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await frame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(4000);

  await logout(page);

  await expect(page)
    .toHaveURL(/login\.aspx/, {
      timeout: 30000
    });

});