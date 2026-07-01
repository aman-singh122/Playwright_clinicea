import { test } from '@playwright/test';
import { login } from '../../utils/login.js';
import { logout } from '../../utils/logout.js';
import { testData } from '../../data/testData.js';

test('Configure Physician And Resource Visibility', async ({ page }) => {

  test.setTimeout(120000);

  await login(page);

  const frame =
    page.locator('#rwinCalendar').contentFrame();

  await page.waitForTimeout(3000);

  // Open Configure Physicians & Resources
  await frame
    .getByTitle('Select Physicians and')
    .click();

  // Enable Doctor
  await frame
   .locator(
  `[id="dvRow_Staff:${testData.doctorId}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-default.btn-xs.active`
) .click();

  // Enable Room 2
  await frame
.locator(
  `[id="dvRow_NonStaff:${testData.room2}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-default.btn-xs.active`
).click();


  // Turn First Doctor ON
  await frame
    .getByText('On', { exact: true })
    .first()
    .click();

  // Apply Changes
  await frame
    .getByRole('button', { name: 'Apply' })
    .click();

  await page.waitForTimeout(2000);

  // Open Configuration Again
  await frame
    .getByTitle('Select Physicians and')
    .click();

  // Turn Doctor OFF
  await frame
    .getByText('Off')
    .nth(3)
    .click();

  // Disable Doctor
  await frame
    .locator(
  `[id="dvRow_Staff:${testData.doctorId}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-primary`
)
    .click();

  // Disable Room 2
  await frame
    .locator(
  `[id="dvRow_NonStaff:${testData.room2}"] > .col-md-2 > .toggle > .toggle-group > .btn.btn-primary`
)
    .click();

  // Apply Changes
  await frame
    .getByRole('button', { name: 'Apply' })
    .click();

  await page.waitForTimeout(3000);

});