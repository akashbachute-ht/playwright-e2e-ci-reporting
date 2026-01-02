import { BasePage } from "./BasePage";

export class RegistrationPage extends BasePage {

  constructor(page) {
    super(page);
    this.registerLink = page.getByText('Register here', { exact: true });
    this.registerText = page.getByRole('heading', { name: 'Register' });

    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
    this.phoneNumberInput = page.getByRole('textbox', { name: 'enter your number' });
    this.occupationDropdown = page.getByRole('combobox');
this.genderMaleRadio = page.getByRole('radio', { name: 'Male', exact: true });
this.passwordInput = page.getByRole('textbox', { name: 'Passsword' });
this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password' });
    this.termsCheckbox = page.getByRole('checkbox');
    this.submitButton = page.getByRole('button', { name: 'Register' });
  }

  async navigateToRegistrationPage() {
    await this.registerLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillRegistrationForm(testData) {
    await this.firstNameInput.fill(testData.firstName);
    await this.lastNameInput.fill(testData.lastName);
    await this.emailInput.fill(testData.email);
    await this.phoneNumberInput.fill(testData.phoneNumber);
    await this.occupationDropdown.selectOption({ label: testData.occupation });
    await this.genderMaleRadio.check();
    await this.passwordInput.fill(testData.password);
    await this.confirmPasswordInput.fill(testData.confirmPassword);
    await this.termsCheckbox.check();
    await this.submitButton.click();
  }

  async registerTextIsVisible() {
    return this.registerText.isVisible();
  }
}
