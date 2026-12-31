import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { BasePage } from '../../pages/Basepage';
import { test } from '../../pages/index';
import sauceData from '../../data/saucedemo.json';

function getSauceUser(username: string) {
  const user = sauceData.user.find((user) => user.username === username);

  if (!user) {
    throw new Error(`User "${username}" was not found in data/saucedemo.json`);
  }

  return user;
}

// These tests are experiments for learning Playwright features and are not part
// of the dependable main regression suite.

test.skip('@smoke Do two users at the same time with two browsers', async ({ browser }) => {
  const user1 = await browser.newContext();
  const page1 = await user1.newPage();

  const user2 = await browser.newContext();
  const page2 = await user2.newPage();

  const loginPage1 = new LoginPage(page1);
  const loginPage2 = new LoginPage(page2);

  await Promise.all([
    loginPage1.goToLoginPage(),
    loginPage2.goToLoginPage(),
  ]);

  await loginPage1.login('standard_user', 'secret_sauce');
  await loginPage2.login('problem_user', 'secret_sauce');
  await loginPage1.verifyLoginSuccess();
  await loginPage2.verifyLoginSuccess();
  await page1.close();
  await page2.close();
});

test.skip('@smoke Different users in two tabs', async ({ browser }) => {
  const context = await browser.newContext();

  const tab1 = await context.newPage();
  const tab2 = await context.newPage();

  const loginPage1 = new LoginPage(tab1);
  const loginPage2 = new LoginPage(tab2);
  const inventoryPage1 = new InventoryPage(tab1);
  const inventoryPage2 = new InventoryPage(tab2);

  await loginPage1.goToLoginPage();
  await loginPage1.login('standard_user', 'secret_sauce');
  await loginPage1.verifyLoginSuccess();

  await loginPage2.goToLoginPage();
  await loginPage2.login('problem_user', 'secret_sauce');
  await loginPage2.verifyLoginSuccess();

  await inventoryPage1.verifyInventoryPageUrl();
  await inventoryPage2.verifyInventoryPageUrl();
});

[
  { username: 'standard_user', password: 'secret_sauce' },
  { username: 'problem_user', password: 'secret_sauce' },
  { username: 'performance_glitch_user', password: 'secret_sauce' },
  { username: 'visual_user', password: 'secret_sauce' },
  { username: 'locked_out_user', password: 'secret_sauce' },
  { username: 'error_user', password: 'secret_sauce' },
].forEach(({ username, password }) => {
  test.skip(`Different users - ${username}`, async ({ loginPage, page }) => {
    await loginPage.goToLoginPage();

    try {
      await loginPage.login(username, password);
      await loginPage.verifyLoginSuccess();
      await page.close();
    } catch (error) {
      console.log('Login failed');
      await page.close();
      throw error;
    }
  });
});

const loginCases = [
  { username: 'standard_user', password: 'secret_sauce', expected: 'success' },
  { username: 'problem_user', password: 'secret_sauce', expected: 'success' },
  { username: 'performance_glitch_user', password: 'secret_sauce', expected: 'success' },
  { username: 'visual_user', password: 'secret_sauce', expected: 'success' },
  { username: 'error_user', password: 'secret_sauce', expected: 'success' },
  { username: 'locked_out_user', password: 'secret_sauce', expected: 'locked' },
];

for (const user of loginCases) {
  test.skip(`Login with ${user.username}`, async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.login(user.username, user.password);

    if (user.expected === 'success') {
      await loginPage.verifyLoginSuccess();
    } else {
      await loginPage.verifyErrorMessage(
        'Epic sadface: Sorry, this user has been locked out.'
      );
    }
  });
}

// test.skip('@smoke Visual test', async ({ loginPageExperiments }) => {
//   await loginPageExperiments.visualLoginPageCheck();
// });

test.skip('@smoke Performance test', async ({ loginPage, basePage }) => {
  await loginPage.goToLoginPage();
  await basePage.loadPerformanceMetrics();
});

// test.skip('@smoke Endpoint test', async ({ loginPageExperiments }) => {
//   await loginPageExperiments.goToLoginPageEndPoint();
// });

test.describe.parallel('Measure Test', () => {
  test.beforeAll(async () => {
    const startPer = performance.now();
    const startTime = Date.now();
    void startPer;
    void startTime;
  });

  test('Loading test', async ({ loginPage }) => {
    await loginPage.goToLoginPage();
  });

  test.skip('EndPoint describe Test', async ({ loginPageExperiments }) => {
    const endpoint = await loginPageExperiments.goToLoginPageEndPoint();
    console.log(endpoint);
  });
});

test.skip('AI generated test cases for SauceDemo', async ({ basePage, loginPage, page }) => {
  await loginPage.goToLoginPage();
  const pageHTML = await page.content();
  const testCases = await basePage.generateTestCases(pageHTML);
  console.log(testCases);
});

test.skip('@smoke Verify Login page', async ({ basePage, loginPage }) => {
  await basePage.checkStatusURL();
  await loginPage.goToLoginPage();
  await loginPage.verifyLoginPage();
  await basePage.getCurrentCookies();
  await basePage.findIframes();
});

test.skip('@smoke Verify fast Login page', async ({ loginPageExperiments }) => {
  const user = getSauceUser('standard_user');

  await loginPageExperiments.goToLoginPage();
  await loginPageExperiments.fastLogin(user.username, user.password);
  await loginPageExperiments.verifyLoginSuccess();
});

test.skip('@smoke Dark mode CSS inject Login page', async ({ basePage, loginPage }) => {
  await basePage.checkStatusURL();
  await loginPage.goToLoginPage();
  await basePage.injectCssScript();
});

test.skip('@smoke Login Page with API intercept', async ({ basePage, loginPage }) => {
  await loginPage.routeApiSetup();
  await loginPage.goToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.verifyLoginSuccess();
  await basePage.interceptLoginState();
});
