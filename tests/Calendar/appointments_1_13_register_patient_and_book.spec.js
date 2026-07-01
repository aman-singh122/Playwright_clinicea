import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { newPatient } from '../../data/patientData.js';



test('Register Patient And Book Appointment', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  const calendarFrame =
    page.locator('#rwinCalendar').contentFrame();

  // Create Appointment Slot
  await calendarFrame
    .locator('.dhx_scale_holder.last-section-class.dhx_scale_holder_now > div:nth-child(7)')
    .click();

  await page.waitForTimeout(2000);

  // Search New Patient
  await calendarFrame
    .getByPlaceholder('Search by Name / File No /')
    .fill(newPatient.firstName);

  await calendarFrame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Add New Patient
  await calendarFrame
    .getByText('Add new?')
    .click();

  const patientFrame =
    page.locator('#rwinPatientDetails').contentFrame();

  await page.waitForTimeout(3000);

  // Last Name
  await patientFrame
    .locator('#txtLastName')
    .fill(newPatient.lastName);

  // Gender
  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlGendr_pnlComboContainer')
    .click();

  await patientFrame
    .getByRole('option', { name: newPatient.gender })
    .click();

  // DOB
 // DOB
await patientFrame
  .locator('.btnCalender')
  .first()
  .click();

await page.waitForTimeout(1000);

await patientFrame
  .getByRole('columnheader', {
    name: /June/
  })
  .click();

await page.waitForTimeout(500);

await patientFrame
  .getByTitle('Previous Year')
  .dblclick();

for (let i = 0; i < newPatient.previousYearClicks; i++) {
  await patientFrame
    .getByTitle('Previous Year')
    .click();
}

await page.waitForTimeout(500);

await patientFrame
  .getByText(newPatient.birthMonth)
  .click();

await page.waitForTimeout(500);

await patientFrame
  .getByRole('cell', { name: newPatient.birthDay })
  .click();

await page.waitForTimeout(1000);
  // Nationality
  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlNationality_pnlDropdownSelect > .select2 > .selection > .select2-selection')
    .click();

  await patientFrame
    .getByRole('searchbox', { name: 'Search' })
    .fill(newPatient.nationality);

  await patientFrame
    .getByRole('option', { name: newPatient.nationality })
    .click();

await patientFrame
  .locator('#btnSave')
  .click();

  // Contact Details
  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Mobile')
    .fill(newPatient.mobile);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Email_1')
    .fill(newPatient.email);

  // Address
  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_Address1')
    .fill(newPatient.address);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_City')
    .fill(newPatient.city);

await patientFrame
  .locator('#btnSave')
  .click();

  await page.waitForTimeout(2000);

  // Activate Patient
//   await patientFrame
//     .getByText('On', { exact: true })
//     .click();

// await patientFrame
//   .locator('#btnSave')
//   .click();


  await page.waitForTimeout(5000);

  // Save Appointment
  await calendarFrame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Appointment
  const appointment =
    calendarFrame.locator('.dhx_event_move').last();

  await appointment.click();

  await page.waitForTimeout(2000);

  // Delete Appointment
  await calendarFrame
    .getByTitle('Delete Appointment.')
    .click();

  await page.waitForTimeout(1000);

  await calendarFrame
    .getByRole('button', { name: /Yes, delete/i })
    .click();

  await page.waitForTimeout(5000);

  // Open Patient List
  await page
    .getByText('Patient', { exact: true })
    .click();

  const patientListFrame =
    page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByRole('button', { name: '⠇' })
    .first()
    .click();

  await patientListFrame
    .getByText('Delete')
    .nth(1)
    .click();

  await patientListFrame
    .locator('#txtDeletedPatientName')
    .fill('Kishori Bhagwat');

  await patientListFrame
    .getByRole('button', { name: /Delete/i })
    .click();

  await page.waitForTimeout(5000);

});