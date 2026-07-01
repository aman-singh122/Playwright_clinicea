import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';
import { testPatient } from '../../data/patientData.js';

test('Book And Delete Appointment', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment
  await frame
    .locator('div:nth-child(5) > div:nth-child(25)')
    .click();

  // Search Patient
  await frame
    .getByPlaceholder('Search by Name / File No /')
    .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

  // Save Appointment
  await frame
    .getByTitle('Save', { exact: true })
    .click();

  await page.waitForTimeout(5000);

  // Open Latest Appointment
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(1000);

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await frame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(3000);

});