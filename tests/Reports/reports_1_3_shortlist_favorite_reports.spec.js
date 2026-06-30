import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Add And Remove Favourite Report', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Report').click();

  const reportFrame =
    page.locator('#rWinReports').contentFrame();

  // Add first report to Favourite
  await reportFrame
    .getByTitle('Click to Add to Favourite')
    .nth(1)
    .click();

  // Add second report to Favourite
// Remove first favourite
await reportFrame
  .getByTitle('Click to Remove from Favourite')
  .first()
  .click();

await page.waitForTimeout(1000);

// Remove second favourite (jo ab first ban gaya hai)
await reportFrame
  .getByTitle('Click to Remove from Favourite')
  .first()
  .click();

  // Remove first Favourite
  await reportFrame
    .getByTitle('Click to Remove from Favourite')
    .first()
    .click();

});