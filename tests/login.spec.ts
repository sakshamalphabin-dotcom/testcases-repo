import { test, expect } from '@playwright/test';


test("Valid login",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill("Admin");
    await page.waitForTimeout(2000);
    await page.locator("input[type='password']").fill("admin123");
    await page.locator(
        "button[type='submit']"
    ).click();
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.waitForTimeout(2000);
    await page.getByAltText("profile picture").first().click();
    await page.waitForTimeout(2000);
    await page.getByText("Logout").first().click();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
})