import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Setup Single Sign-On', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  await page.getByRole('button', { name: 'Tools' }).click();
  await page.getByText('Organization').click();

  const adminFrame = page.locator('#rwinAdministration').contentFrame();
  const orgFrame = adminFrame.locator('#OrgMaster').contentFrame();

  await adminFrame.getByText('Care & Cure').click();

  // Wait for Security button
  const securityButton = orgFrame.getByRole('button', { name: /Security/i });

  await securityButton.waitFor({ state: 'visible' });
  await securityButton.scrollIntoViewIfNeeded();
  await securityButton.click({ force: true });

  // Wait until OrgSettings iframe is loaded
  await orgFrame.locator('#OrgSettings').waitFor();

  const settingsFrame = orgFrame.locator('#OrgSettings').contentFrame();

  await settingsFrame
    .getByRole('button', { name: 'Setup Single Sign-On' })
    .click();

  await settingsFrame
    .getByText('OK', { exact: true })
    .click();

  await settingsFrame
    .getByRole('button', { name: 'Save' })
    .click();

  await orgFrame
    .getByRole('button', { name: 'SAVE' })
    .click();

});