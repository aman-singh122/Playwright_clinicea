export async function deletePatient(page, patientName) {

  await page.getByText('Patient', { exact: true }).click();

  const patientListFrame =
    page.locator('#rwinPatientList').contentFrame();

  await page.waitForTimeout(3000);

  await patientListFrame
    .getByRole('button', { name: '⠇' })
    .first()
    .click();

  await patientListFrame
    .getByText('Delete')
    .nth(1)
    .click();

  await patientListFrame
    .locator('#txtDeletedPatientName')
    .fill(patientName);

  await patientListFrame
    .getByRole('button', { name: /Delete/i })
    .click();

  await page.waitForTimeout(5000);
}