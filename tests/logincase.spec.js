import {test, expect} from '@playwright/test'

//email mytestuseremail12@gmail.com
//pass myteststrongpass

test('login with username and pass', async ({page}) =>{
    await page.goto('https://automationexercise.com')
    // Consent kezeles
    const consentButton = page.getByRole('button', { name: 'Consent' })
        if (await consentButton.count() > 0) {
            await consentButton.first().click({ force: true })
    // varunk mig eltunik az overlay
            await page.waitForSelector('.fc-consent-root', { state: 'hidden', timeout: 5000 })
        }

    await expect(page.locator('h2:has-text("Features Items")')).toBeVisible()
    await page.locator('li a[href="/login"]').click()
    await expect(page.locator('h2:has-text("Login to your account")')).toBeVisible()
    await page.locator('input[data-qa="login-email"]').fill('mytestuseremail12@gmail.com')
    await page.locator('input[data-qa="login-password"]').fill('myteststrongpass')
    await page.locator('button[data-qa="login-button"]').click()

    await expect(page.locator('li a:has-text("Logged in as")')).toBeVisible()

    //await page.locator('li a:has-text("Delete Account")').click()
    //await expect(page.locator('li a:has-text("Delete Account")')).click()
    //await expect(page.locator('h2:has-text("ACCOUNT DELETED!")')).toBeVisible()
})