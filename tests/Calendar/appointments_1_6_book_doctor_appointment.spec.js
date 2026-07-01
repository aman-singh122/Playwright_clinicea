import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';
import { testPatient } from '../../data/patientData.js';

test('Book Doctor Appointment', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Open Physician / Resource Configuration
  await frame
    .getByTitle('Select Physicians and')
    .click();

  // Enable Doctor
  await frame
    .getByText('Off', { exact: true })
    .nth(3)
    .click();

  // Enable Room1
  await frame
    .locator(
  `[id="dvRow_NonStaff:${testData.room1}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-default.btn-xs.active`
)
    .click();

  // Toggle Doctor
  await frame
    .getByText('On', { exact: true })
    .first()
    .click();

  // Apply Configuration
  await frame
    .getByRole('button', {
      name: 'Apply'
    })
    .click();

  await page.waitForTimeout(2000);

  // Switch To Day View
  await frame
    .getByRole('button', {
      name: 'Day',
      exact: true
    })
    .click();

  await page.waitForTimeout(2000);

  // Select Appointment Slot
  await frame
    .locator('div:nth-child(19)')
    .first()
    .click();

  await page.waitForTimeout(2000);

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
    .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Select Resource
  await frame
    .getByTitle('Resource', { exact: true })
    .click();

  await frame
.getByRole('option', {
  name: testData.room1
})
    .click();

  // Add Service
  // Add Service
await frame
  .getByText('Add Service')
  .click();

await page.waitForTimeout(2000);

// Service tab
await frame
  .getByRole('button', { name: 'Service' })
  .click();

await page.waitForTimeout(1000);

console.log("===== DEBUG AFTER SERVICE TAB =====");

const addItems = frame.getByTitle('Add Item');

console.log("Total Add Items:", await addItems.count());

for (let i = 0; i < await addItems.count(); i++) {
  console.log(
    `AddItem ${i}:`,
    await addItems.nth(i).isVisible().catch(() => false)
  );
}

// await page.pause();

// // Add Item
// await frame
//   .getByTitle('Add Item')
//   .nth(2)     
//   .click();

await page.waitForTimeout(1000);

// Close popup
const closeBtn = frame.locator('#pnlBillItemSearch #btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

  // Save Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(3000);

  // Open Appointment
  await frame
    .locator('.dhx_event_move')
    .first()
    .click();

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await frame
    .getByRole('button', {
      name: 'Yes, delete'
    })
    .click();

  await page.waitForTimeout(3000);

  // Switch Back To Week View
  await frame
    .getByRole('button', {
      name: 'Week'
    })
    .click();

  await page.waitForTimeout(2000);

  // Open Configuration Again
  await frame
    .getByTitle('Select Physicians and')
    .click();

  // Doctor Off
  await frame
    .getByText('Off')
    .nth(3)
    .click();

  // Doctor On
  await frame
    .getByText('On', { exact: true })
    .nth(3)
    .click();

  // Apply
  await frame
    .getByRole('button', {
      name: 'Apply'
    })
    .click();

  await page.waitForTimeout(2000);

  // Open Configuration Again
  await frame
    .getByTitle('Select Physicians and')
    .click();

  // Disable Room1
  await frame
.locator(
  `[id="dvRow_NonStaff:${testData.room1}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-primary`
) .click();

  // Apply
  await frame
    .getByRole('button', {
      name: 'Apply'
    })
    .click();

  await page.waitForTimeout(3000);

});