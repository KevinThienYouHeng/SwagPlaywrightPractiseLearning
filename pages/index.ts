//Fixture in this file
import { test as base} from '@playwright/test';
import { LoginPage } from './LoginPage';
import { LoginPageExperiments } from './LoginPageExperiments';
import { InventoryPage } from './InventoryPage';
import { CartPage } from './CartPage';
import { Checkout } from './CheckoutPage';
import { BasePage } from './Basepage';
import { MobileLoginPage } from './MobileLoginPage';

type MyFixtures = {
    loginPage: LoginPage;
    loginPageExperiments: LoginPageExperiments;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    mobileLoginPage: MobileLoginPage;
    checkoutPage: Checkout;
    standardUser: LoginPage;
    basePage: BasePage;

}

export const test = base.extend<MyFixtures>({

    basePage: async ({ page}, use) => {
        const basePage = new BasePage(page);
        await use(basePage);
    },
    loginPage: async ({ page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    loginPageExperiments: async ({ page}, use) => {
        const loginPageExperiments = new LoginPageExperiments(page);
        await use(loginPageExperiments);
    },
    inventoryPage: async ({ page}, use) => {
        const inventoryPage = new InventoryPage(page);
        await use(inventoryPage);
    },
    cartPage: async ({ page}, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutPage: async ({ page}, use) => {
        const checkoutPage = new Checkout(page);
        await use(checkoutPage);
    },
    standardUser: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goToLoginPage();
        await loginPage.login('standard_user', 'secret_sauce');
        await use(loginPage);
    },
    mobileLoginPage: async ({ page}, use) => {
        const mobileLoginPage = new MobileLoginPage(page);
        await use(mobileLoginPage);
    }

});

export {expect} from '@playwright/test';
