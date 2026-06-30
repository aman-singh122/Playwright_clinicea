import { test } from '@playwright/test';
import { login } from '../../utils/login.js';

test('Attach Document To Patient', async ({ page }) => {

  test.setTimeout(180000);

  await login(page);

  // Open Documents Module
await page.getByText('Documents').click();

const documentsFrame =
page.locator('#rwinDocMgr').contentFrame();

await documentsFrame
.getByText('Patient Documents')
.click();

await documentsFrame
.getByRole('searchbox',{
name:/Patient Details/i
})
.fill('Alex');

await documentsFrame
.locator('#btnSearchDoc')
.click();

await documentsFrame
  .getByRole('button', { name: /Add Doc/i })
  .first()
  .click();

 await page.locator('#dvDocumentHandlerContainer iframe').contentFrame().getByLabel('', { exact: true }).locator('b').click();
  await page.locator('#dvDocumentHandlerContainer iframe').contentFrame().getByRole('option', { name: 'Insurance Card' }).click();
  await page.locator('#dvDocumentHandlerContainer iframe').contentFrame().getByText('Browse').click();
// await page.pause();
  await page.locator('#rwinDocMgr').contentFrame().getByRole('button', { name: 'View Doc.' }).click();


  await page.waitForTimeout(3000);

});