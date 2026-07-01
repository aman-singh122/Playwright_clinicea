import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';
import { testPatient } from '../../data/patientData.js';

test('Print Appointments', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Open More Options Menu
  await frame
    .getByRole('button', { name: '⠇' })
    .click();

  // Open Print Appointments
  await frame
    .getByText('Print Appointment(s)')
    .click();

  await page.waitForTimeout(3000);

  // Print Preview
  const printFrame =
    page.locator('#rWinPrintPreview').contentFrame();

  await printFrame
    .getByRole('button', { name: ' Print' })
    .click();

  await page.waitForTimeout(3000);

});