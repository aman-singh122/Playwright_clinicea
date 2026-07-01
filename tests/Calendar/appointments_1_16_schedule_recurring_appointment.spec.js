import { test, expect } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testPatient } from '../../data/patientData.js';
import { testData } from '../../data/testData.js';

test('Schedule Recurring Appointment', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Create Appointment Slot
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(4)')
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

  // Set Repeat Type = Weekly
  await frame
    .locator('#lblSetRepeatVal')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByRole('option', {
      name: 'Weekly'
    })
    .click();

  await page.waitForTimeout(1000);

  // Repeat Every 1 Week
  await frame
    .locator('#txtRepeatTypeNumber')
    .fill('1');

  // Repeat For 4 Occurrences
  await frame
    .locator('#txtRepeatAfterOcc')
    .fill('4');

  await page.waitForTimeout(1000);

  // Save Recurrence Pattern
  await frame
    .getByRole('button', {
      name: /Save/i
    })
    .first()
    .click();

  await page.waitForTimeout(3000);

  // Save Appointment
  await frame
    .getByTitle('Save', {
      exact: true
    })
    .click();

  await page.waitForTimeout(5000);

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

  await page.waitForTimeout(2000);

  await frame
    .getByRole('button', {
      name: /Delete/i
    })
    .click();

  await page.waitForTimeout(5000);

  await logout(page);

  await expect(page)
    .toHaveURL(/login\.aspx/, {
      timeout: 30000
    });

});