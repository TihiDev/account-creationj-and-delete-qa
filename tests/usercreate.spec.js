import {test, expect} from '@playwright/test'
 
test('user can create account, can access it and can delete it', async ({page}) => {
    await page.goto('https://automationexercise.com/')
    // Consent kezeles
const consentButton = page.getByRole('button', { name: 'Consent' })
if (await consentButton.count() > 0) {
    await consentButton.first().click({ force: true })
    // varunk mig eltunik az overlay
    await page.waitForSelector('.fc-consent-root', { state: 'hidden', timeout: 5000 })
}
    //megnezzuk hogy betoltotte jol az oldal
    await expect(page.locator('h2:has-text("Features Items")')).toBeVisible()
    await page.locator('a[href="/login"]').click()
    //megnezzuk hogy a loginformon vagyunk e
    await expect(page.locator('h2:has-text("New User Signup!")')).toBeVisible()
    await page.locator('input[data-qa="signup-name"]').fill("Marcus Dave")
    await page.locator('input[data-qa="signup-email"]').fill("marcus.dave12@gmail.com")
    await page.locator('button[data-qa="signup-button"]').click()
    //kitoltsuk az adatokat
    await expect(page.locator('h2:has-text("Enter Account Information")')).toBeVisible()
    await page.locator('input[id="id_gender1"]').check()
    await page.locator('input[data-qa="password"]').fill('mytestuserpassword')
    await page.locator('select[data-qa="days"]').selectOption('12')
    await page.locator('select[data-qa="months"]').selectOption('3')
    await page.locator('select[data-qa="years"]').selectOption('1998')
    await page.locator('input[id="newsletter"]').check()
    await page.locator('input[id="optin"]').check()
    await page.locator('input[data-qa="first_name"]').fill("Marcus")
    await page.locator('input[data-qa="last_name"]').fill('Dave')
    await page.locator('input[data-qa="company"]').fill('TestCompanynice')
    await page.locator('input[data-qa="address"]').fill('Test Street Address 12')
    await page.locator('input[data-qa="address2"]').fill('Menomano')
    await page.locator('select[data-qa="country"]').selectOption('Canada')
    await page.locator('input[data-qa="state"]').fill('MontenegroTest')
    await page.locator('input[data-qa="city"]').fill('TestVaros')
    await page.locator('input[data-qa="zipcode"]').fill('435432')
    await page.locator('input[data-qa="mobile_number"]').fill('1234567890')
    await page.locator('button[data-qa="create-account"]').click()
    //ellenorizzuk hogy sikerult e az accouint letrehozasa
    await expect(page.locator('h2:has-text("Account Created")')).toBeVisible()
    await page.locator('a[data-qa="continue-button"]').click()
    //megnezzuk hogy be van e automatikusan jelentkezve
    await expect(page.locator('li a', {hasText:'Logged in as'})).toBeVisible()
    await page.locator('a[href="/delete_account"]').click()
    //ellenorizzuk hogy torolve lett e az account
    await expect(page.locator('h2:has-text("Account Deleted!")')).toBeVisible()
    await page.locator('a[data-qa="continue-button"]').click()
})