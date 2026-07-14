import {test} from '@playwright/test';

test("First Login",async ({page})=>{

await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("aartitate628@gmail.com");
await page.locator("#userPassword").fill("Password@123")
await page.locator("#login").click()
await page.waitForTimeout(15000);

});