import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {

  constructor(page) {
    super(page);
    this.emailInput = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton = page.locator('#login');
    this.loginError = page.getByText('Incorrect email or password.');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isLoginErrorVisible() {
    return this.loginError.isVisible();
  }
}
