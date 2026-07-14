import test, {chromium} from "playwright/test";
test("My First Test case", async ({page})=>{
    const browser = await chromium.launch({headless:false});//service

    //context1 -seperate window

    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto("https://www.google.com/");

    const page2 = await context1.newPage();
    await page2.goto("https://www.amazon.com/");

    //context2 -seperate window

    const context2 = await browser.newContext();
    const page3 = await context2.newPage();
    await page3.goto("https://www.flipkart.com/");

    const page4 = await context2.newPage();
    await page4.goto("https://www.facebook.com/");
});

//Fixture - a way to share the code between test cases
//Already created objects in playwright
//UI

//Browser - chromium, firefox, webkit - browser service
//Context - incognito window - cokkie, cache, local storage free session, brand new session
//Page - tab
