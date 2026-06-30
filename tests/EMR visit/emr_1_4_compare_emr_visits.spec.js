import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { createPatient } from '../../utils/createPatient.js';
import { deletePatient } from '../../utils/deletePatient.js';
import { emrVisitData } from '../../data/emrVisitData.js';

test('Copy EMR Visit', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  // Create Patient
  const patientName = await createPatient(page);

  // Open Newly Created Patient
  let patientListFrame = page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByText(patientName)
    .first()
    .click();

  await page.waitForTimeout(3000);

  let frame = page.locator('#rwinPatientProfile').contentFrame();

  // ==========================
  // Create EMR
  // ==========================

  await frame.getByRole('button', { name: ' CaseSheets' }).click();

  const searchBox = frame.getByRole('searchbox', {
    name: 'Search',
    description: 'Search'
  });

  await searchBox.fill(emrVisitData.searchTerm);

  await frame.locator('#btnTemplateSearch').click();

  await frame
    .locator('[id="38415807-de2f-47fa-b417-54513b20040b_btnCasesheetApply"]')
    .click();

  await frame
    .locator('#item_1101010000')
    .fill(emrVisitData.chiefComplaint);

  await frame.locator('#YesNo_2110060100').click();
  await frame.locator('#YesNo_2110060200').click();
  await frame.locator('#YesNo_2110060300').click();
  await frame.locator('#YesNo_2110060400').click();

  await frame.getByRole('button', { name: ' Save' }).click();

  await frame.getByRole('button', { name: 'New Visit' }).click();

  await frame.getByRole('button', { name: 'OK' }).click();

  // ==========================
  // Open Patient Again
  // ==========================

  await page.getByText('Patient', { exact: true }).click();

  patientListFrame = page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByText(patientName)
    .first()
    .click();

  await page.waitForTimeout(3000);

  frame = page.locator('#rwinPatientProfile').contentFrame();

  // ==========================
  // Create Copy
  // ==========================

  await frame
    .locator('#dvPreviousVisit')
    .getByText('Create a Copy')
    .first()
    .click();

  await page.waitForTimeout(3000);

  await frame
    .locator('#item_2110060500')
    .fill('headache, hypertension, high blood pressure');

  await frame.getByRole('button', { name: ' Save' }).click();

  await frame.getByRole('button', { name: 'New Visit' }).click();

  await frame.getByRole('button', { name: 'OK' }).click();


await page.getByText('Patient', { exact: true }).click();

await page.locator('#rwinPatientList').contentFrame()
  .getByText('Aman Singh')
  .click();

await page.locator('#rwinPatientProfile').contentFrame()
  .getByRole('button', { name: 'Compare Visits' })
  .click();

const compareFrame = page
  .locator('#rwinPatientProfile')
  .contentFrame()
  .locator('#dvCompareConatiner')
  .contentFrame();

await compareFrame
  .getByRole('searchbox', { name: 'Search' })
  .fill('dermatology in');

await compareFrame
  .locator('#btnTemplateSearch')
  .click();

await page.waitForTimeout(2000);

// Try clicking the first visible + button
await compareFrame
  .locator('[id^="btnAdd_"]')
  .first()
  .click();

await compareFrame
  .getByRole('button', { name: 'Apply' })
  .click();
 
  await page.waitForTimeout(2000);

  // Delete Patient

  await page.getByText('Patient', { exact: true }).click();

  await deletePatient(page, patientName);

  await logout(page);

});