import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { createPatient } from '../../utils/createPatient.js';
import { deletePatient } from '../../utils/deletePatient.js';
import { emrVisitData } from '../../data/emrVisitData.js';

test('Edit EMR Visit', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  // Create Patient
  const patientName = await createPatient(page);

  // Open Newly Created Patient
  const patientListFrame = page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByText(patientName)
    .first()
    .click();

  await page.waitForTimeout(3000);

  const frame = page.locator('#rwinPatientProfile').contentFrame();

  // Open CaseSheets
  await frame
    .getByRole('button', { name: ' CaseSheets' })
    .click();

  // Search CaseSheet
  const searchBox = frame.getByRole('searchbox', {
    name: 'Search',
    description: 'Search'
  });

  await searchBox.fill(emrVisitData.searchTerm);

  await frame.locator('#btnTemplateSearch').click();

  await frame
    .locator('[id="38415807-de2f-47fa-b417-54513b20040b_btnCasesheetApply"]')
    .click();

  // Chief Complaint
  await frame
    .locator('#item_1101010000')
    .fill(emrVisitData.chiefComplaint);

  // Yes / No
  await frame.locator('#YesNo_2110060100').click();
  await frame.locator('#YesNo_2110060200').click();
  await frame.locator('#YesNo_2110060300').click();
  await frame.locator('#YesNo_2110060400').click();

  // Save
  await frame.getByRole('button', { name: ' Save' }).click();

  // New Visit
  await frame.getByRole('button', { name: 'New Visit' }).click();
  await frame.getByRole('button', { name: 'OK' }).click();

  // ==========================
  // Edit Existing EMR
  // ==========================

  await frame.getByText('Edit Existing').click();

  await frame
    .locator('#item_1101010000')
    .fill('Acne and blisters face');

  await frame.getByRole('button', { name: ' Save' }).click();

  await frame.getByRole('button', { name: 'New Visit' }).click();

  await frame.getByRole('button', { name: 'OK' }).click();

  // ==========================
  // Print Previous Visit
  // ==========================

  await frame
    .locator('#dvPreviousVisit')
    .getByText('Print')
    .click();

  const printFrame = page.locator('#rWinPrintPreview').contentFrame();

  await printFrame
    .getByRole('button', { name: ' Print' })
    .click();

  await printFrame
    .getByRole('button', { name: 'X', exact: true })
    .click();

  await page.waitForTimeout(2000);

  // Back to Patient Module
  await page.getByText('Patient', { exact: true }).click();

  // Delete Patient
  await deletePatient(page, patientName);

  await logout(page);

});