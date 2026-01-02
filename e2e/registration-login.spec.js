import { test, expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { LoginPage } from "../pages/LoginPage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { getRegistrationData } from "../utility/testData";

test.describe("Authentication", () => {
  test(
    "User can register and login successfully",
    { tags: ["@smoke", "@auth"] },
    async ({ page }) => {

      // ✅ Proper Allure metadata (WORKING)
      allure.epic("Authentication");
      allure.feature("User Registration & Login");
      allure.story("Register new user and login successfully");
      allure.severity("critical");
      allure.owner("Akash");

      const registrationPage = new RegistrationPage(page);
      const loginPage = new LoginPage(page);
      const data = getRegistrationData();

      await loginPage.navigate("/client/#/auth/login");
      await registrationPage.navigateToRegistrationPage();
      await registrationPage.fillRegistrationForm(data);

      await loginPage.navigate("/client/#/auth/login");
      await loginPage.login(data.email, data.password);

      await expect(page).toHaveURL(/dashboard/);

      // 📸 Screenshot attachment
      await test.info().attach("Dashboard Screenshot", {
        body: await page.screenshot({ fullPage: true }),
        contentType: "image/png",
      });
    }
  );
});
