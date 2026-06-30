export async function logout(page) {

  await page
    .getByRole('button', {
      name: 'Test Staff'
    })
    .click();

  await page
    .locator('#btnSignout')
    .click();
}