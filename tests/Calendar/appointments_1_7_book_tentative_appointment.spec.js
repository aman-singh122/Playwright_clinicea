import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testPatient } from '../../data/patientData.js';
import { testData } from '../../data/testData.js';

test('Book Tentative Appointment', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(5000);

  // Create Appointment
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(5)')
    .click();

  await page.waitForTimeout(1000);

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
    .fill(testPatient.searchName);

  await page.waitForTimeout(1000);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Tentative Subject
  await frame
    .locator('#txtSubject')
    .fill(testData.tentativeSubject);

  await page.waitForTimeout(1000);

  // Save
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Appointment
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(2000);

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByRole('button', { name: 'Yes, delete' })
    .click();

  await page.waitForTimeout(5000);

});