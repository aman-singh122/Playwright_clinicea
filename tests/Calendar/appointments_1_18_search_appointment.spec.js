import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testPatient } from '../../data/patientData.js';

test('Search Appointment', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(5)')
    .click();

  await page.waitForTimeout(2000);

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

  await page.waitForTimeout(5000);

  // Open Search Appointment Panel
  await frame
    .locator('#btnSearchAppByName')
    .click();

  await page.waitForTimeout(2000);

  // Search By Mobile Number
  await frame
    .getByRole('searchbox', {
      name: 'Patient Mobile'
    })
    .fill(testPatient.mobile);

  await page.waitForTimeout(2000);

  // Verify Upcoming Appointments
  await frame
    .getByRole('button', {
      name: 'Upcoming'
    })
    .click();

  await page.waitForTimeout(2000);

  // Verify Past Appointments
  await frame
    .getByRole('button', {
      name: 'Past'
    })
    .click();

  await page.waitForTimeout(2000);

  // Back To Upcoming
  await frame
    .getByRole('button', {
      name: 'Upcoming'
    })
    .click();

  await page.waitForTimeout(3000);

  // Open Created Appointment
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(2000);

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await frame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(4000);

  await logout(page);

  await expect(page)
    .toHaveURL(/login\.aspx/, {
      timeout: 30000
    });

});