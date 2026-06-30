// import { test } from '@playwright/test';
// import { login } from '../utils/login.js';

// test('Edit Appointment Status To Postponed', async ({ page }) => {

//   test.setTimeout(180000);

//   await login(page);

//   const frame =
//     page.locator('#rwinCalendar').contentFrame();

//   await page.waitForTimeout(3000);

//   // Create Appointment
//   await frame
//     .locator('div:nth-child(5) > div:nth-child(23)')
//     .click();

//   await page.waitForTimeout(1000);

//   await frame
//     .getByPlaceholder('Search by Name / File No /')
//     .fill('yt');

//   await frame
//     .locator('#btnPatientSearch')
//     .click();

//   await page.waitForTimeout(1000);

//   await frame
//     .getByTitle('Save', { exact: true })
//     .click();

//   await page.waitForTimeout(3000);

//   // Open Created Appointment
//   const appointment =
//     frame.locator('.dhx_event_move').last();

//   await appointment.click();

//   await page.waitForTimeout(2000);

//   // Status Dropdown
//   await frame
//     .getByLabel('Scheduled')
//     .click();

//   await page.waitForTimeout(1000);

//   // Select Cancelled
//   await frame
//     .locator('li.select2-results__option')
//     .filter({ hasText: 'Cancelled' })
//     .last()
//     .click();

//   await page.waitForTimeout(2000);

//   // Reason Dropdown
//   await page
//     .locator('b')
//     .first()
//     .click();

//   await page.waitForTimeout(1000);

//   // Postponed Reason
//   await page
//     .getByRole('option', { name: 'Postponed' })
//     .click();

//   await page.waitForTimeout(1000);

//   // Cancel Appointment
//   await page
//     .getByRole('button', { name: 'Cancel Appointment' })
//     .click();

//   await page.waitForTimeout(5000);

//   // Close popup if still open
//   await page.waitForTimeout(2000);

//   // Re-open appointment
//   await appointment.click();

//   await page.waitForTimeout(2000);

//   await frame
//   .locator('.dhx_event_move')
//   .last()
//   .click();

// await page.waitForTimeout(2000);

// await frame
//   .getByTitle('Delete Appointment.')
//   .click();

// await page.waitForTimeout(1000);

// await frame
//   .getByRole('button', { name: /Yes, delete/i })
//   .click();

//   await page.waitForTimeout(5000);

// });