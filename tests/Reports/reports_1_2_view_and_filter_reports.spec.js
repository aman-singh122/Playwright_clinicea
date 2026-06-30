import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('View And Filter Reports', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByText('Report').click();

  const reportFrame = page.locator('#rWinReports').contentFrame();

  // Dashboard filter
  await reportFrame
    .locator('iframe')
    .contentFrame()
    .getByRole('button', { name: '1m' })
    .click();

  // Finance Category
  await reportFrame
    .getByRole('textbox', { name: 'All' })
    .click();

  await reportFrame
    .getByRole('option', { name: 'Finance' })
    .click();

  // Search report
await reportFrame
  .getByRole('searchbox', { name: 'Search' })
  .fill('service sales');

await reportFrame
  .locator('#btnSearchReportCatg')
  .click();

// Wait for search results
await page.waitForTimeout(3000);

// Run button
const runButton = reportFrame
  .getByRole('button', { name: 'Run' })
  .first();

await runButton.waitFor({ state: 'visible' });

await runButton.click({ force: true });

  // Wait for report iframe
  await reportFrame
    .locator('iframe')
    .nth(1)
    .waitFor();

  const resultFrame = reportFrame
    .locator('iframe')
    .nth(1)
    .contentFrame();

  // Date filters
  await resultFrame
    .getByRole('button', { name: '7d' })
    .click();

  await resultFrame
    .getByRole('button', { name: '1m' })
    .click();

  // Chart
  await resultFrame
    .getByTitle('Click to View Chart')
    .click();

  // Back to All category
  await reportFrame
    .getByRole('textbox', { name: 'Finance' })
    .click();

  await reportFrame
    .getByRole('option', { name: 'All' })
    .click();

  await reportFrame
    .getByRole('searchbox', { name: 'Search' })
    .fill('');

  await reportFrame
    .locator('#btnSearchReportCatg')
    .click();

});