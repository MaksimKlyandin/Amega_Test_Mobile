// tests/signInButton.test.js

describe('Fundix app E2E test', () => {
    it('should Sign in - Sell USD - Close position - Sign out', async () => {
        /*const signInButton = $('~Sign in'); 
        await signInButton.waitForDisplayed({
            timeout: 15000,
            timeoutMsg: 'Sign In button did not appear after 15 seconds'
        });
        expect(signInButton).toBeDisplayed();

        await signInButton.click();*/

        console.log('📱 Current activity:', await driver.getCurrentActivity());
        await driver.saveScreenshot('./screenshots/before_login.png');
        // ============ LOGIN ============
        const emailInput = await $('android=new UiSelector().resourceId("login_email_input")');
        await emailInput.waitForDisplayed({ timeout: 15000 });
        await emailInput.setValue('aisana.b+1@amegacorp.com');

        const passwordInput = await $('android=new UiSelector().resourceId("login_password_input")');
        await passwordInput.setValue('Tester01');

        const continueButton = await $('android=new UiSelector().text("Continue")');
        await continueButton.click();
        await driver.saveScreenshot('./screenshots/after_continue.png');


        // ============ SKIP ONBOARDING ============
        const skipButton = await $('android=new UiSelector().text("Skip")');
        await skipButton.waitForDisplayed({ timeout: 20000 });
        await skipButton.click();
        await driver.saveScreenshot('./screenshots/after_skip.png');


        // ============ NAVIGATE TO MARKETS ============
        const marketsTab = await $('~Markets');
        await marketsTab.waitForDisplayed({ timeout: 20000 });
        await marketsTab.click();

        // ============ SCROLL TO USDJPY ============
        const usdjpyItem = await $('android=new UiSelector().resourceId("markets_listItem_card_27")');
        await browser.execute('mobile: scroll', {
          strategy: 'accessibility id',
          selector: 'USDJPY'
        });
        await usdjpyItem.waitForDisplayed({ timeout: 15000 });
        await usdjpyItem.click();

        // ============ SELECT 1H TIMEFRAME ============
        const timeframe1H = await $('~1H');
        await timeframe1H.waitForDisplayed();
        await timeframe1H.click();

        // ============ CLICK SELL BUTTON ============
        const sellButton = await $('android=new UiSelector().resourceId("assetDetails_sell_button")');
        await sellButton.waitForDisplayed();
        await sellButton.click();

        // ============ SELECT AMOUNT 5000 ============
        const amount5000 = await $('~5,000');
        await amount5000.waitForDisplayed();
        await amount5000.click();

        // ============ CLICK "SELL NOW" ============
        const sellNowButton = await $('~Sell now');
        await sellNowButton.waitForDisplayed();
        await sellNowButton.click();

        // Wait for trade confirmation
        await browser.pause(3000);

        // ============ GO TO PORTFOLIO ============
        const portfolioTab = await $('~Portfolio');
        await portfolioTab.waitForDisplayed();
        await portfolioTab.click();

        // ============ VALIDATE POSITION AMOUNT ============
        const portfolioAmount = await $('android=new UiSelector().resourceId("portfolio_headerCard_title_text")');
        await portfolioAmount.waitForDisplayed({ timeout: 10000 });
        const amountText = await portfolioAmount.getText();
        console.log(`Portfolio amount displayed: ${amountText}`);
        expect(amountText).toContain('5,000'); 

        // ============ OPEN PROFILE MENU ============
        const profileIcon = await $('android=new UiSelector().className("android.view.ViewGroup").instance(25)');
        await profileIcon.waitForDisplayed();
        await profileIcon.click();

        // ============ SCROLL DOWN AND CLICK SIGN OUT ============
        const signOutButton = await $('~Sign Out');
        await browser.execute('mobile: scroll', {
          strategy: 'accessibility id',
          selector: 'Sign Out'
        });

        await signOutButton.waitForDisplayed({ timeout: 10000 });
        await signOutButton.click();

        // ============ CONFIRM LOGOUT ============
        const logoutConfirmButton = await $('~Log out');
        await logoutConfirmButton.waitForDisplayed({ timeout: 10000 });
        await logoutConfirmButton.click();

        // ============ VALIDATE BACK TO LOGIN SCREEN ============
        await emailInput.waitForDisplayed({ timeout: 10000 });
        console.log('Successfully logged out and returned to login screen');

    });
});
