# SauceDemo test data

This folder contains test data used by the Playwright learning tests.

## `saucedemo.json`

This file contains the publicly available SauceDemo demo usernames and passwords. The login tests can read the data and use it to test different login scenarios.

Example usage:

```ts
import sauceData from '../../data/saucedemo.json';

const user = sauceData.user[0];

await loginPage.login(user.username, user.password);
```

The data can also be used to create one test for each SauceDemo user.

Do not add real usernames, passwords, API keys, tokens, or personal information to this folder. Use environment variables or a secret manager for private credentials.
