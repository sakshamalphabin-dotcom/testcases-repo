import { test, expect } from '@playwright/test';


test("verify error message",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //await page.setViewportSize({ width: 1920, height: 720 });
    await page.getByPlaceholder("Username").fill("Admin");
    await page.waitForTimeout(2000);
    await page.locator("input[type='password']").fill("admin123");
    await page.locator(
        "button[type='submit']"
    ).click();
   const errorMessage =  await page.locator("(//p[@class='oxd-text oxd-text--p oxd-alert-content-text'])[1]").textContent();
   console.log(errorMessage);
   //await expect(errorMessage).toContain("Invalid credentials");
   expect(errorMessage?.includes("Invalid credentials")).toBeTruthy();
})