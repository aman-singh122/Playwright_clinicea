import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Export Report', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Report').click();

  const reportFrame = page.locator('#rWinReports').contentFrame();

  // Dashboard filter
  await reportFrame
    .locator('iframe')
    .contentFrame()
    .getByRole('button', { name: '7d' })
    .click();

  // Finance Category
  await reportFrame
    .getByRole('textbox', { name: 'All' })
    .click();

  await reportFrame
    .getByRole('option', { name: 'Finance' })
    .click();

  // Search Report
  await reportFrame
    .getByRole('searchbox', { name: 'Search' })
    .fill('service sales');

  await reportFrame
    .locator('#btnSearchReportCatg')
    .click();

  await page.waitForTimeout(3000);

  // Run Report
  const runButton = reportFrame
    .getByRole('button', { name: 'Run' })
    .first();

  await runButton.waitFor({ state: 'visible' });

  await runButton.click({ force: true });

  // Wait for Report
  await reportFrame
    .locator('iframe')
    .nth(1)
    .waitFor();

  const resultFrame = reportFrame
    .locator('iframe')
    .nth(1)
    .contentFrame();

  // Filter
  await resultFrame
    .getByRole('button', { name: '1m' })
    .click();

  // Export
  await resultFrame
    .getByRole('button', { name: 'Export' })
    .click();

  // Email
  await page
    .getByRole('textbox', {
      name: 'Enter a E-Mail Address'
    })
    .fill('ranjannikhil334@gmail.com');

  // Final Export
  await page
    .getByRole('button', {
      name: /Export/i
    })
    .click();

  await page.waitForTimeout(5000);

});