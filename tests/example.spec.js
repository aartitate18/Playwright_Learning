/* @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
playwright commands 

1 - record a flow 
code gen = code generator

npx playwright codegen

2 - execute
by default playwright execute all testcase in headless mode

npx playwright test

headed mode
npx playwright test --headed

report 
npx playwright show-report 
https://www.saucedemo.com/

use: {
    Base URL to use in actions like `await page.goto('')`. 
    // baseURL: 'http://localhost:3000',
    screenshot : "on",
    video : "on",
     Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer 
    trace: 'on-first-retry',
  },

*/

import { test, expect } from '@playwright/test';
import users from "../test-data/users.json" with {type:"json"}

for(let user of users){
test(`test ${user.username}`, async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(user.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(user.password);
  await page.locator('[data-test="login-button"]').click();
});

}