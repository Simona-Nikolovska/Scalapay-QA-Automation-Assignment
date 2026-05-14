require("dotenv").config();

const { test, expect } = require("@playwright/test");

test("Merchant portal validation", async ({ page }) => {
  // Open login page
  await page.goto("https://partner.development.scalapay.com/login", {
    waitUntil: "domcontentloaded",
  });

  const email = process.env.EMAIL;
  const password = process.env.PASSWORD;

  // Perform login
  const emailInput = page.locator("#email");
  const passwordInput = page.locator("#password");
  const loginButton = page.locator('button[type="submit"]');

  await expect(emailInput).toBeVisible();

  await emailInput.fill(email);
  await passwordInput.fill(password);

  await loginButton.click();

  // Verify successful login redirect
  await expect(page).toHaveURL(
    "https://partner.development.scalapay.com/account/profile"
  );

  // Validate sidebar is displayed
  const sidebar = page.locator('[data-automation="sidebar-main-div"]');

  await expect(sidebar).toBeVisible();

  // Validate sidebar items
  const sidebarInStore = sidebar.locator(
    '[data-automation="sidebar-inStoreDashboard"]'
  );
  const sidebarAccount = sidebar.locator('[data-automation="sidebar-profile"]');
  const sidebarLogout = sidebar.locator('[data-automation="sidebar-logout"]');

  await expect(sidebarInStore).toBeVisible();
  await expect(sidebarAccount).toBeVisible();
  await expect(sidebarLogout).toBeVisible();

  // Navigate to Account page
  await sidebarAccount.click();

  // Verify Account page is displayed
  await expect(page.locator("h2")).toHaveText("Account");

  // Validate profile form fields
  const profileForm = page
    .locator('[data-automation="UserDetailForm_Form"]')
    .first();

  await expect(profileForm).toBeVisible();

  await expect(profileForm.locator('input[name="firstName"]')).toBeVisible();
  await expect(profileForm.locator('input[name="lastName"]')).toBeVisible();
  await expect(page.locator('input[name="language"]')).toBeVisible();

  // Validate Confirm button
  const confirmButton = profileForm.locator(
    '[data-automation="UserDetailForm_Submit_Button"]'
  );

  await expect(confirmButton).toBeVisible();
  await expect(confirmButton).toHaveText("Confirm");
});
