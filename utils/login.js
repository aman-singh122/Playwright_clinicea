import { expect } from '@playwright/test';

export async function login(page) {
  await page.goto(process.env.CLINICEA_URL);

  await page.locator('#txtUseremail')
    .fill(process.env.CLINICEA_EMAIL);

  await page.locator('#txtPassword')
    .fill(process.env.CLINICEA_PASSWORD);

  await page.getByText('No').click();

  await page.getByRole('button', {
    name: 'Sign in'
  }).click();

  await expect(page)
    .toHaveURL(/clinic\.aspx/, {
      timeout: 60000
    });
}