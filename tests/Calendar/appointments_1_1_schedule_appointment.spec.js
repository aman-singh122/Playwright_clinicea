import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { patientData , testPatient} from '../../data/patientData.js';

test('Create and Delete Appointment', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  await page.getByText('Calendar').click();

  const frame = page.locator('#rwinCalendar').contentFrame();

  // Create Appointment Slot
  await frame
    .locator('.dhx_scale_holder.last-section-class.dhx_scale_holder_now > div:nth-child(5)')
    .click();

  // Search Patient
await frame
  .getByPlaceholder('Search by Name / File No /')
  .fill(testPatient.searchName);

  await page.waitForTimeout(1000);

  const searchBtn = frame.locator('#btnPatientSearch');

  console.log("Search Button Enabled:", await searchBtn.isEnabled());

  if (await searchBtn.isEnabled()) {
    await searchBtn.click();
  }

  await page.waitForTimeout(3000);

console.log(
  "Patient Visible:",
  await frame
    .getByText(testPatient.displayName)
    .isVisible()
    .catch(() => false)
);

  console.log("Add Service Visible:",
    await frame.getByText('Add Service').isVisible().catch(() => false)
  );

 // Open Add Service
await frame
  .getByText('Add Service')
  .click();

await page.waitForTimeout(2000);

// Select Service tab
await frame
  .getByRole('button', { name: 'Service' })
  .click();

await page.waitForTimeout(1000);

// Click Add Item
await frame
  .getByTitle('Add Item')
  .nth(2)      
  .click();

await page.waitForTimeout(1000);

// Close search popup (agar present ho)
const closeBtn = frame.locator('#pnlBillItemSearch #btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

// Save Appointment
await frame
  .getByTitle('Save', { exact: true })
  .click();

await page.waitForTimeout(3000);

// Open created appointment
await frame
  .locator('.dhx_event_move')
  .last()
  .click();

await page.waitForTimeout(1000);

// Delete
await frame
  .getByTitle('Delete Appointment.')
  .click();

await frame
  .getByRole('button', { name: /Yes, delete/i })
  .click();

await logout(page);

await expect(page).toHaveURL(/login\.aspx/);
});