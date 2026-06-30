// import { test } from '@playwright/test';
// import { login } from '../../utils/login.js';
// import { logout } from '../../utils/logout.js';
// import { createPatient } from '../../utils/createPatient.js';
// import { deletePatient } from '../../utils/deletePatient.js';
// import { emrVisitData } from '../../data/emrVisitData.js';

// test('Merge Two Patients - Step 1', async ({ page }) => {

//   test.setTimeout(300000);

//   // ==========================
//   // Login
//   // ==========================

//   await login(page);

//   // ==========================
//   // Create First Patient
//   // ==========================

//   const patientName = await createPatient(page);

//   // ==========================
//   // Open First Patient
//   // ==========================

//   let patientListFrame =
//     page.locator('#rwinPatientList').contentFrame();

//   await page.waitForTimeout(3000);

//   await patientListFrame
//     .getByText(patientName)
//     .first()
//     .click();

//   await page.waitForTimeout(3000);

//   let frame =
//     page.locator('#rwinPatientProfile').contentFrame();

//   // ==========================
//   // Create First EMR
//   // ==========================

//   await frame
//     .getByRole('button', { name: ' CaseSheets' })
//     .click();

//   const searchBox = frame.getByRole('searchbox', {
//     name: 'Search',
//     description: 'Search'
//   });

//   await searchBox.fill(emrVisitData.searchTerm);

//   await frame
//     .locator('#btnTemplateSearch')
//     .click();

//   await frame
//     .locator('[id="38415807-de2f-47fa-b417-54513b20040b_btnCasesheetApply"]')
//     .click();

//   await frame
//     .locator('#item_1101010000')
//     .fill(emrVisitData.chiefComplaint);

//   await frame.locator('#YesNo_2110060100').click();
//   await frame.locator('#YesNo_2110060200').click();
//   await frame.locator('#YesNo_2110060300').click();
//   await frame.locator('#YesNo_2110060400').click();

//   await frame
//     .getByRole('button', { name: ' Save' })
//     .click();

//   await frame
//     .getByRole('button', { name: 'New Visit' })
//     .click();

//   await frame
//     .getByRole('button', { name: 'OK' })
//     .click();

//   // ==========================
//   // Print First EMR
//   // ==========================

//   await frame
//     .locator('#dvPreviousVisit')
//     .getByText('Print')
//     .first()
//     .click();

//   const printFrame =
//     page.locator('#rWinPrintPreview').contentFrame();

//   await printFrame
//     .getByRole('button', { name: ' Print' })
//     .click();

//   await printFrame
//     .getByRole('button', { name: 'X', exact: true })
//     .click();

//   await page.waitForTimeout(2000);

//   // ====================================================
//  // ==========================
// // Create Second Patient (Same Name)
// // ==========================
// // Close EMR properly
// await page.getByText('Patient', { exact: true }).click();

// // Wait for Patient module to load
// await page.waitForTimeout(5000);

// patientListFrame = page.locator('#rwinPatientList').contentFrame();
// const patientFrame = page.locator('#rwinPatientDetails').contentFrame();

// // Wait until Add New button is visible
// await patientListFrame
//   .getByRole('button', { name: /Add New/i })
//   .waitFor();

// await patientListFrame
//   .getByRole('button', { name: /Add New/i })
//   .click();

// // First Name
// await patientFrame
//   .locator('#txtFirstName')
//   .fill('Kunal');

// // Last Name
// await patientFrame
//   .locator('#txtLastName')
//   .fill('Sharma');

// // Gender
// await patientFrame
//   .locator('#cp_CtrlQuickPatient1_ddlGendr_pnlComboContainer')
//   .click();

// await patientFrame
//   .getByRole('option', { name: 'M' })
//   .click();

// // DOB
// await patientFrame
//   .locator('.btnCalender')
//   .first()
//   .click();

// await patientFrame
//   .getByRole('columnheader', { name: /June/ })
//   .click();

// for (let i = 0; i < 5; i++) {
//   await patientFrame
//     .getByTitle('Previous Year')
//     .click();
// }

// await patientFrame
//   .locator('#input_cp_CtrlQuickPatient1_dpPatientDateOfBirth_pnlDatetimePickerContainer')
//   .fill('29-Jun-2012');

// await patientFrame
//   .locator('#input_cp_CtrlQuickPatient1_dpPatientDateOfBirth_pnlDatetimePickerContainer')
//   .press('Enter');

// // Mobile
// await patientFrame
//   .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Mobile')
//   .fill('7462015068');

// // Email
// await patientFrame
//   .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlContactDetails1_CtrlMaster1_pnlMain_7_Email_1')
//   .fill('aman@gmail.com');

// // Address
// await patientFrame
//   .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_Address1')
//   .fill('vill-delhi');

// // Nationality
// await patientFrame
//   .locator('#cp_CtrlQuickPatient1_ddlNationality_pnlDropdownSelect .select2-selection')
//   .click();

//   await patientFrame
//     .locator('#cp_CtrlQuickPatient1_ddlNationality_pnlDropdownSelect')
//     .click();

//   await patientFrame
//     .getByRole('searchbox', { name: 'Search' })
//     .fill(patientData.nationality);

//   await patientFrame
//     .getByRole('option', { name: patientData.nationality })
//     .click();

// // Save
// await patientFrame
//   .getByRole('button', { name: 'Save' })
//   .click();

// // City
// await patientFrame
//   .locator('#txtPrimary_cp_CtrlQuickPatient1_CtrlAddress1_CtrlMaster1_pnlMain_6_City')
//   .fill('Delhi');

// await patientFrame
//   .getByRole('button', { name: 'Save' })
//   .click();

// await page.waitForTimeout(5000);

// // ==========================
// // Open Second Patient
// // ==========================

// await page.getByText('Patient', { exact: true }).click();

// await patientListFrame
//   .getByText('Kunal Sharma')
//   .first()
//   .click();

// await page.waitForTimeout(3000);

// const secondFrame = page.locator('#rwinPatientProfile').contentFrame();

// // ==========================
// // Create Second EMR
// // ==========================
// // ==========================
// // Create Second EMR
// // ==========================

// await secondFrame
//   .getByRole('button', { name: ' CaseSheets' })
//   .click();

// const secondSearchBox = secondFrame.getByRole('searchbox', {
//   name: 'Search',
//   description: 'Search'
// });

// await secondSearchBox.fill(emrVisitData.searchTerm);

// await secondFrame
//   .locator('#btnTemplateSearch')
//   .click();

// await secondFrame
//   .locator('[id="38415807-de2f-47fa-b417-54513b20040b_btnCasesheetApply"]')
//   .click();

// await secondFrame
//   .locator('#item_1101010000')
//   .fill(emrVisitData.chiefComplaint);

// await secondFrame.locator('#YesNo_2110060100').click();
// await secondFrame.locator('#YesNo_2110060200').click();
// await secondFrame.locator('#YesNo_2110060300').click();
// await secondFrame.locator('#YesNo_2110060400').click();

// await secondFrame
//   .getByRole('button', { name: ' Save' })
//   .click();

// await secondFrame
//   .getByRole('button', { name: 'New Visit' })
//   .click();

// await secondFrame
//   .getByRole('button', { name: 'OK' })
//   .click();

// // Print EMR
// await secondFrame
//   .locator('#dvPreviousVisit')
//   .getByText('Print')
//   .first()
//   .click();

// const secondPrintFrame =
//   page.locator('#rWinPrintPreview').contentFrame();

// await secondPrintFrame
//   .getByRole('button', { name: ' Print' })
//   .click();

// await secondPrintFrame
//   .getByRole('button', { name: 'X', exact: true })
//   .click();

// await page.waitForTimeout(2000);



// // ==========================
// // Merge Patients
// // ==========================

// await page.getByText('Patient', { exact: true }).click();

// await page
//   .locator('#rwinPatientList')
//   .contentFrame()
//   .getByText('Aman Singh', { exact: true })
//   .click();

// const patientDetailsFrame =
//   page.locator('#rwinPatientDetails').contentFrame();

// await patientDetailsFrame
//   .getByRole('button', { name: 'More Options' })
//   .click();

// await patientDetailsFrame
//   .getByRole('link', { name: 'Merge' })
//   .click();

// await patientDetailsFrame
//   .getByRole('button', { name: 'Select the Patient to be' })
//   .click();

// await patientDetailsFrame
//   .locator('#btnAddNew')
//   .click();

// await patientDetailsFrame
//   .getByRole('button', { name: 'Merge Patient' })
//   .click();

// await page.waitForTimeout(5000);

//   // Delete

//   await page.getByText('Patient', { exact: true }).click();

//   await deletePatient(page, patientName);



// });