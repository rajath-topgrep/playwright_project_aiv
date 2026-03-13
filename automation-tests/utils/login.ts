export async function login(page, role) {

  await page.goto("https://yourapp.com/login");

  await page.fill("#email", role.email);
  await page.fill("#password", role.password);

  await page.click("button[type=submit]");

}
