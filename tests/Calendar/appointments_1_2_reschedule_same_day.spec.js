import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { patientData , testPatient} from '../../data/patientData.js';


test('Create Drag And Delete Appointment', async ({ page }) => {

  test.setTimeout(300000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(5000);

  // Create Appointment
  await frame
    .locator('#dvschedulerData > div:nth-child(5) > div:nth-child(5)')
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

  // Open once and close
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(2000);

  await frame
    .locator('#btnCancelAppointmentDetails')
    .click();

  await page.waitForTimeout(3000);

  // Drag Appointment
  const appointment =
    frame.locator('.dhx_event_move').last();

  await appointment.waitFor({
    state: 'visible',
    timeout: 30000
  });

  const box =
    await appointment.boundingBox();

  if (!box) {
    throw new Error('Appointment not found');
  }

  const centerX =
    box.x + box.width / 2;

  const centerY =
    box.y + box.height / 2;

  await page.mouse.move(
    centerX,
    centerY
  );

  await page.waitForTimeout(3000);

  await page.mouse.down();

  await page.waitForTimeout(3000);

  // 4 slots down
  await page.mouse.move(
    centerX,
    centerY + 100,
    {
      steps: 400
    }
  );

  await page.waitForTimeout(5000);

  await page.mouse.up();

  await page.waitForTimeout(10000);

  // Open shifted appointment
  await frame
    .locator('.dhx_event_move')
    .last()
    .click();

  await page.waitForTimeout(3000);

  // Delete Appointment
  await frame
    .getByTitle('Delete Appointment.')
    .click();

  await page.waitForTimeout(2000);

  await frame
    .getByRole('button', {
      name: /Yes, delete/i
    })
    .click();

  await page.waitForTimeout(5000);

});