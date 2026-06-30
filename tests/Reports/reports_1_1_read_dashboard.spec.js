import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Read Dashboard Report', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Reports
  await page.getByText('Report').click();

  const reportFrame = page
    .locator('#rWinReports')
    .contentFrame()
    .locator('iframe')
    .contentFrame();

  await reportFrame
    .getByRole('button', { name: '7d' })
    .click();

  await page.waitForTimeout(1000);

  await reportFrame
    .getByRole('button', { name: '1m' })
    .click();

  await page.waitForTimeout(2000);

});