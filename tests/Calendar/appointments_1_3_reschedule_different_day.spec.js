import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { patientData ,testPatient} from '../../data/patientData.js';

test('Reschedule Appointment To Different Day', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(5000);

  // Create Appointment
  await frame
    .locator('.dhx_scale_holder.last-section-class.dhx_scale_holder_now > div:nth-child(5)')
    .click();

  await page.waitForTimeout(2000);

await frame
  .getByPlaceholder('Search by Name / File No /')
  .fill(testPatient.searchName);

  await frame
    .locator('#btnPatientSearch')
    .click();

  await page.waitForTimeout(2000);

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

  // Cut Appointment
  await frame
    .locator('#btnDottedMenuContainer #dropdownMenuButtonAss')
    .click();

  await page.waitForTimeout(1000);

  await frame
    .getByText('Cut Appointment')
    .click();

  await page.waitForTimeout(3000);

  // Move To Tomorrow
await frame
  .getByRole('button', { name: /Week/i })
  .click();

await page.waitForTimeout(2000);



  await page.waitForTimeout(3000);


  // Paste Appointment
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(5)')
    .click();

  await page.waitForTimeout(5000);

  // Open Shifted Appointment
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
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(5000);

});