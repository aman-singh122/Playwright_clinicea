import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';
import { testPatient } from '../../data/patientData.js';

test('Edit Appointment Duration Doctor Resource', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment Slot
  await frame
    .locator('div:nth-child(4) > div:nth-child(24)')
    .click();

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
   .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(3000);

  // Save Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(3000);

  // Open Appointment
  await frame
    .locator('div:nth-child(4) > .dhx_cal_event > .dhx_event_move')
    .click();

  // Change Duration
  await frame
    .getByText('15m')
    .click();

  await frame
    .getByPlaceholder('min')
    .click();

  await frame
    .getByPlaceholder('min')
    .fill('30');

  await frame
    .getByPlaceholder('min')
    .press('Enter');

  // Open Time Picker
  await frame
    .locator('#dv_cp_CtrlAppointmentDetails1_dtpAppointmentEndTime_pnlDatetimePickerContainer > .input-group-addon > .btnTime')
    .click();

  // Adjust Minutes
  await frame
    .getByTitle('Decrement Minute')
    .dblclick();

  await frame
    .getByTitle('Decrement Minute')
    .click();

  await frame
    .getByTitle('Decrement Minute')
    .click();

  await frame
    .getByTitle('Increment Minute')
    .click();

  await frame
    .getByTitle('Increment Minute')
    .click();

  await frame
    .getByTitle('Increment Minute')
    .click();

  await frame
    .locator('#input_cp_CtrlAppointmentDetails1_dtpAppointmentEndTime_pnlDatetimePickerContainer')
    .press('Enter');

  // Select Doctor
  await frame
    .locator('.select2-selection.select2-selection--single.select2-selection--clearable > .select2-selection__arrow')
    .click();

await frame
  .getByRole('option', {
    name: testData.doctorName
  })
  .click();

  await frame
    .locator('#dvApptDetailsBody')
    .click();

  // Select Resource
  await frame
    .getByTitle('Resource', { exact: true })
    .click();

  await frame
    .getByRole('option', {
      name: testData.resourceName
    })
    .click();

  // Add Service
await frame
  .getByText(testData.addService)
  .click();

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

  // Save Updated Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(3000);

  // Open Appointment
  await frame
    .locator('div:nth-child(11) > .dhx_cal_event > .dhx_event_move')
    .click();

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

await frame
  .getByRole('button', {
    name: testData.yesDelete
  })
  .click();

  await page.waitForTimeout(3000);

  // Cleanup Configuration (EXACT CODEGEN FLOW)
  await frame
    .getByTitle('Select Physicians and')
    .click();

  await frame
    .getByText('On', { exact: true })
    .nth(1)
    .click();

  await frame
    .locator(`[id="dvRow_NonStaff:${testData.resourceName}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-primary`)
    .click();

await frame
  .getByRole('button', {
    name: testData.apply
  })
  .click();

  await page.waitForTimeout(3000);

});