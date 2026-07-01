import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';
import { testPatient } from '../../data/patientData.js';


test('View Appointment Audit Details', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment
  await frame
    .getByText('add one?')
    .click();

  await page.waitForTimeout(1000);

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
    .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Add Service
  await frame
    .getByText(testData.addService)
    .click();

  await page.waitForTimeout(1000);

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

  await page.waitForTimeout(1000);

  // Save Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(3000);

  // Select Physician
  await frame
    .getByTitle('Physician', { exact: true })
    .click();

await frame
  .getByRole('option', {
    name: testData.auditDoctor
  })
  .click();

  await page.waitForTimeout(1000);

  // Save Again
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Appointment
  const appointment =
    frame.locator('.dhx_event_move').last();

  await appointment.click();

  await page.waitForTimeout(2000);

  // Open Audit Details
  await frame
    .getByText('Last Updated by')
    .click();

  await page.waitForTimeout(3000);

  // Close Audit Popup
  await frame
    .locator('#btnApptQuickClose')
    .click();

  await page.waitForTimeout(1000);

  // Close Appointment Window
  await frame
    .locator('#btnCancelAppointmentDetails')
    .click();

  await page.waitForTimeout(2000);

  // Reopen Appointment
  await appointment.click();

  await page.waitForTimeout(2000);

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByRole('button', { name: /Yes, delete/i })
    .click();

  await page.waitForTimeout(5000);

});