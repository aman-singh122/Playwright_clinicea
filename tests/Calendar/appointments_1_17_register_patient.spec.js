import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { patientData } from '../../data/patientData.js';

test('Register Patient And Book Appointment', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  // Open Patient Module
  await page
    .getByText('Patient', { exact: true })
    .click();

  const patientFrame =
    page.locator('#rwinPatientDetails').contentFrame();

  const patientListFrame =
    page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  // Add New Patient
  await patientListFrame
    .getByRole('button', {
      name: /Add New/i
    })
    .click();

  await page.waitForTimeout(3000);

  // Patient Details
  await patientFrame
    .locator('#txtFirstName')
    .fill(patientData.firstName);

  await patientFrame
    .locator('#txtLastName')
    .fill('Singh');

  // Gender
  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlGendr_pnlComboContainer')
    .click();

  await patientFrame
    .getByRole('option', { name: patientData.gender })
    .click();

  // Mobile
  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Mobile')
    .fill(patientData.mobile);

  // Email
  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Email_1')
    .fill(patientData.email);

  // DOB (simple way)
  await patientFrame
    .locator('#input_cp_CtrlQuickPatient1_dpPatientDateOfBirth_pnlDatetimePickerContainer')
    .fill(patientData.dob);

  // Address
  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_Address1')
    .fill(patientData.address);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_City')
    .fill(patientData.city);

  // Nationality
  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlNationality_pnlDropdownSelect')
    .click();

  await patientFrame
    .getByRole('searchbox', { name: 'Search' })
    .fill(patientData.nationality);

  await patientFrame
    .getByRole('option', { name: patientData.nationality })
    .click();

  // Save Patient
await patientFrame
  .locator('#btnSave')
  .click();

  await page.waitForTimeout(5000);

  // Open Calendar
  await page
    .getByText('Calendar', { exact: true })
    .click();

  const calendarFrame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment
  await calendarFrame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(6)')
    .click();

  await page.waitForTimeout(2000);

  // Search Patient
// Search Patient
await calendarFrame
  .getByPlaceholder('Search by Name / File No /')
  .fill(patientData.firstName);

await page.waitForTimeout(1000);

// Click Search Button
await calendarFrame
  .locator('#btnPatientSearch')
  .click();

await page.waitForTimeout(3000);

// Select Patient
await calendarFrame
  .getByText(`${patientData.firstName} ${patientData.lastName}`)
  .first()
  .click();

await page.waitForTimeout(2000);

  // Save Appointment
  await calendarFrame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Appointment
  await calendarFrame
    .locator('.dhx_event_move')
    .last()
    .click();

  // Delete Appointment
  await calendarFrame
    .getByTitle('Delete Appointment.')
    .click();

  await calendarFrame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(3000);

  await logout(page);

  await expect(page)
    .toHaveURL(/login\.aspx/, {
      timeout: 30000
    });

});