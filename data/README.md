# SauceDemo test data

This folder contains test data used by the Playwright learning tests.

## `saucedemo.json`

This file contains the publicly available SauceDemo demo usernames and passwords. The `user` array contains real demo accounts. The `negativeLoginCases` array contains intentionally invalid input scenarios, such as an empty username or password.

Example usage:

```ts
import sauceData from '../../data/saucedemo.json';

const user = sauceData.user[0];

await loginPage.login(user.username, user.password);
```

Negative login data can be used like this:

```ts
const loginCase = sauceData.negativeLoginCases[0];

await loginPage.login(loginCase.username, loginCase.password);
await loginPage.verifyErrorMessage(loginCase.expectedError);
```

The data can also be used to create one test for each SauceDemo user or validation case.

Do not add real usernames, passwords, API keys, tokens, or personal information to this folder. Use environment variables or a secret manager for private credentials.
