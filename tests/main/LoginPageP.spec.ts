//import { test } from '@playwright/test';
import { test } from '../../pages/index';
import sauceData from '../../data/saucedemo.json';

//test.describe.configure({mode: 'parallel'});
type LoginOutcome = 'success' | 'locked';
type LoginCase = {
    username: string;
    expected: LoginOutcome;
};

function getSauceUser(username: string) {
    const user = sauceData.user.find(
        user => user.username === username
    );

    if (!user) {
        throw new Error(
        `User "${username}" was not found in data/saucedemo.json`
        );
    }

    return user;
}

function getNegativeLoginCase(name: string) {
    const loginCase = sauceData.negativeLoginCases.find(
        loginCase => loginCase.name === name
    );

    if (!loginCase) {
        throw new Error(
            `Negative login case "${name}" was not found in data/saucedemo.json`
        );
    }

    return loginCase;
}

const loginCases: LoginCase[] = [
  { username: 'standard_user', expected: 'success' },
  { username: 'problem_user', expected: 'success' },
  { username: 'locked_out_user', expected: 'locked' },
];

for (const loginCase of loginCases) {
  test(`@smoke Login with ${loginCase.username}`, async ({ loginPage }) => {
    const user = getSauceUser(loginCase.username);
    await loginPage.goToLoginPage();
    await loginPage.login(user.username, user.password);

    if (loginCase.expected === 'success') {
      await loginPage.verifyLoginSuccess();
    } else {
      await loginPage.verifyErrorMessage(
        'Epic sadface: Sorry, this user has been locked out.'
      );
    }
  });
}

test('Login Page with no username', async ({ loginPage }) => {
    const loginCase = getNegativeLoginCase('missing_username');

    await loginPage.goToLoginPage();
    await loginPage.login(loginCase.username, loginCase.password);
    await loginPage.verifyErrorMessage(loginCase.expectedError);
})

test('Login Page with no password', async ({ loginPage }) => {
    const loginCase = getNegativeLoginCase('missing_password');

    await loginPage.goToLoginPage();
    await loginPage.login(loginCase.username, loginCase.password);
    await loginPage.verifyErrorMessage(loginCase.expectedError);
})

test('Login Page with no username and no password', async ({loginPage}) => {
    const loginCase = getNegativeLoginCase('missing_username_and_password');

    await loginPage.goToLoginPage();
    await loginPage.login(loginCase.username, loginCase.password);
    await loginPage.verifyErrorMessage(loginCase.expectedError);
})

test('Login Page with invalid credentials', async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.login('Max', 'Lestappen');
    await loginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
})

test('@special-user Login Page with username performance_glitch_user can log in', async ({loginPage }) => {
    
    const user = getSauceUser('performance_glitch_user');
    await loginPage.goToLoginPage();
    await loginPage.login(user.username, user.password);
    await loginPage.verifyLoginSuccess();
})

test('@special-user Login Page with visual_user can log in', async ({ loginPage}) => {
    
    const user = getSauceUser('visual_user');
    await loginPage.goToLoginPage();
    await loginPage.login(user.username, user.password);
    await loginPage.verifyLoginSuccess();
})



