import {test, expect} from '@playwright/test';


test('rahulshettyacademy registration', async ({ browser,page }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const regBtn= page1.getByRole('link', { name: 'Register' })
    await regBtn.click();
    const firstName= page1.locator('#firstName');
    await firstName.fill('Ramakrishna');
    const lastName= page1.locator('#lastName');
    await lastName.fill('Manne');
    const email= page1.locator('#userEmail');
    await email.fill('ramakrishna.manne@example1.com');
    const phone= page1.locator('#userMobile');
    await phone.fill('1234567890');
    const occupation= page1.getByRole('combobox')
    await occupation.selectOption('Student');
    const genderMaleRadio= page1.locator("input[value='Male']")
    await genderMaleRadio.click();
    const genderFemaleradio= page1.locator("input[value='Female']")
    await genderFemaleradio.click();
    const password= page1.locator('#userPassword')
    await password.fill('Ramakrishna@1234');
    const confirmPassword= page1.locator('#confirmPassword')
    await confirmPassword.fill('Ramakrishna@1234');
    const eighteenYearscheckBox= page1.getByRole('checkbox')
    await eighteenYearscheckBox.check();
    const registerBtn= page1.locator('input.btn.btn-block.login-btn:visible')
    await registerBtn.click();
    //await expect(page1.getByText('Automation Practice')).toBeVisible();
});

test('rahulshettyacademy login', async ({ browser,page }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const email= page1.locator('#userEmail');
    await email.fill('ramakrishna.manne@example1.com');
    const password= page1.locator('#userPassword');
    await password.fill('Ramakrishna@1234');
    const loginBtn= page1.locator('input.btn.btn-block.login-btn:visible')
    await loginBtn.click();
    await expect.soft(page1.getByText('Automation Practice')).toBeVisible();
});

test.only('Web Client App login', async ({ page }) => {
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
})

test('Child windows hadndling', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })