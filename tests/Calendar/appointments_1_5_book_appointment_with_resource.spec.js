import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import {testData} from '../../data/testData.js';
import { patientData ,testPatient} from '../../data/patientData.js';

test('Book And Delete Appointment With Resource', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Switch To Day View
  await frame
    .getByRole('button', {
      name: 'Day',
      exact: true
    })
    .click();

  await page.waitForTimeout(2000);

  // Enable Room1 Resource
  await frame
    .getByTitle('Select Physicians and')
    .click();

  await page.waitForTimeout(1000);

  await frame
.locator(
  `[id="dvRow_NonStaff:${testData.room1}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-default.btn-xs.active`
).click();

  await page.waitForTimeout(1000);

  await frame
    .getByRole('button', {
  name: testData.applyButton
}).click();

  await page.waitForTimeout(3000);

  // Create Appointment Slot
  await frame
    .locator('#dvschedulerData > div:nth-child(2) > div:nth-child(5)')
    .click();

  await page.waitForTimeout(2000);

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
   .fill(testPatient.searchName);

  await page.waitForTimeout(1000);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Add Service
 // Add Service
await frame
  .getByText(testData.addService)
  .click();

await page.waitForTimeout(2000);

// Click Service tab
await frame
  .getByRole('button', {
  name: testData.serviceButton
})
  .click();

await page.waitForTimeout(1000);

// Click visible Add Item
// Click first visible Add Item
const addItems = frame.getByTitle('Add Item');

let clicked = false;

for (let i = 0; i < await addItems.count(); i++) {
  if (await addItems.nth(i).isVisible().catch(() => false)) {
    await addItems.nth(i).click();
    clicked = true;
    break;
  }
}

if (!clicked) {
  throw new Error('No visible Add Item found.');
}

await page.waitForTimeout(1000);

// Close popup
const closeBtn = frame.locator('#pnlBillItemSearch #btnSearchQuickClose');

if (await closeBtn.isVisible().catch(() => false)) {
  await closeBtn.click();
}

await page.waitForTimeout(1000);

  // Save Appointment
  await frame
   .getByTitle(testData.saveButton, {
  exact: true
})
    .click();

  await page.waitForTimeout(4000);

  // Verify Appointment
  await frame
    .locator('div:nth-child(36) > .dhx_event_move')
    .click();

  await page.waitForTimeout(2000);

  await frame
    .locator('#btnCancelAppointmentDetails')
    .click();

  await page.waitForTimeout(1000);

  // Delete Appointment
  await frame
    .locator('div:nth-child(36) > .dhx_event_move')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(4000);

});