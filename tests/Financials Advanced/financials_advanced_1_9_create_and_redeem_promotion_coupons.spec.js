import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Create Promotion Coupon', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Promotions
  await page.getByRole('button', { name: 'Tools' }).click();
  await page.getByText('Promotions').click();

  const adminFrame =
    page.locator('#rwinAdministration').contentFrame();

  await page.waitForTimeout(2000);

  // Add New Promotion
  await adminFrame
    .getByRole('button', { name: /Add New/i })
    .click();

  // Promotion Name
  await adminFrame
    .locator('#txtName')
    .fill('End of the year');

  // Coupon Promotion
  await adminFrame
    .locator('#dvCouponPromo')
    .getByText('No', { exact: true })
    .click();

  // Coupon Prefix
  await adminFrame
    .locator('#txtPrefix')
    .fill('EOY');

  // Coupon Range
  await adminFrame
    .locator('#txtMinCoup')
    .fill('1');

  await adminFrame
    .locator('#txtMaxCoup')
    .fill('1000');

  // Discount Type
  await adminFrame
    .getByText('Percentage')
    .click();

  // Discount %
  await adminFrame
    .locator('#cp_txtServicDiscount_txtPercentage')
    .fill('20');

  // Save Promotion
  await adminFrame
    .getByText('Save & Print')
    .click();

  await page.waitForTimeout(5000);

});