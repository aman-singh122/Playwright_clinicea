import { patientData } from '../data/patientData.js';

export async function createPatient(page) {

  await page.getByText('Patient', { exact: true }).click();

  const patientFrame =
    page.locator('#rwinPatientDetails').contentFrame();

  const patientListFrame =
    page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByRole('button', { name: /Add New/i })
    .click();

  await page.waitForTimeout(3000);

  await patientFrame.locator('#txtFirstName').fill(patientData.firstName);

  await patientFrame.locator('#txtLastName').fill(patientData.lastName);

  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlGendr_pnlComboContainer')
    .click();

  await patientFrame
    .getByRole('option', { name: 'M' })
    .click();

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Mobile')
    .fill(patientData.mobile);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Email_1')
    .fill(patientData.email);

  await patientFrame
    .locator('#input_cp_CtrlQuickPatient1_dpPatientDateOfBirth_pnlDatetimePickerContainer')
    .fill(patientData.dob);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_Address1')
    .fill(patientData.address);

  await patientFrame
    .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_City')
    .fill(patientData.city);

  await patientFrame
    .locator('#cp_CtrlQuickPatient1_ddlNationality_pnlDropdownSelect')
    .click();

  await patientFrame
    .getByRole('searchbox', { name: 'Search' })
    .fill(patientData.nationality);

  await patientFrame
    .getByRole('option', { name: patientData.nationality })
    .click();

  await patientFrame
    .locator('#btnSave')
    .click();

  await page.waitForTimeout(5000);

  return `${patientData.firstName} ${patientData.lastName}`;
}