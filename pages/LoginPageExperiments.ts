import { expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class LoginPageExperiments extends LoginPage {
  async goToLoginPagePerformance(): Promise<void> {
    const performanceTime = performance.now();

    await this.navigate('https://www.saucedemo.com/');
    await this.pageLoadPerformance(performanceTime);
  }

  async goToLoginPageEndPoint(): Promise<number> {
    return this.measureEndpointPerformance('https://www.saucedemo.com/');
  }

  async visualLoginPageCheck(): Promise<void> {
    await this.goToLoginPage();
    await expect(this.page).toHaveScreenshot('login-page.png');
  }

  async fastLogin(username: string, password: string): Promise<void> {
    const startTime = Date.now();

    await this.username.evaluate((element: HTMLInputElement, value) => {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value'
      )?.set;

      if (nativeInputValueSetter) {
        nativeInputValueSetter.call(element, value);
      } else {
        element.value = value;
      }

      element.dispatchEvent(new Event('input', { bubbles: true }));
    }, username);

    await this.password.evaluate((element: HTMLInputElement, value) => {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value'
      )?.set;

      if (nativeInputValueSetter) {
        nativeInputValueSetter.call(element, value);
      } else {
        element.value = value;
      }

      element.dispatchEvent(new Event('input', { bubbles: true }));
    }, password);

    await this.loginButton.click();
    await this.logDuration(startTime);
  }
}
