Feature('Login');

Scenario('should display login screen elements', async ({ I }) => {
  I.waitForElement('~welcome-background-image', 10);
  I.see('Enter Defi App');
  I.tap('~enter-defi-app-button');
  I.see('Welcome!');
  I.see('Enter your email or connect a Web3 wallet to get started.');
  I.seeElement('~email-input');
  I.seeElement('~login-button');
  I.seeElement('~login-with-google');
  I.seeElement('~login-with-apple');
  I.seeElement('~login-with-discord');
  I.seeElement('~login-with-twitter');
  I.seeElement('~faq-accordion');
  I.seeElement('~login-footer-item-Help');
  I.seeElement('~login-footer-item-Privacy');
  I.seeElement('~login-footer-item-Terms');
});

Scenario('should display error for invalid email', async ({ I }) => {
  I.waitForElement('~welcome-background-image', 10);
  I.see('Enter Defi App');
  I.tap('~enter-defi-app-button');
  I.waitForElement('~email-input', 10);
  I.fillField('~email-input', 'invalid-email');
  I.tap('~login-button');
  I.see('Invalid email address');
});

Scenario(
  'should navigate to OTP screen on successful email login',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);
    I.fillField('~email-input', 'test@example.com');
    I.tap('~login-button');
    I.waitForElement('~verify-otp-title', 10);
    I.seeElement('~verify-otp-title');
    I.see(`We've sent a verification code to test@example.com`);

    // Enter PIN code in the hidden input field
    I.waitForElement('~otp-input', 5);
    I.fillField('~otp-input', '123456');

    // Verify the entered code is displayed
    I.see('1');
    I.see('2');
    I.see('3');
    I.see('4');
    I.see('5');
    I.see('6');
  },
);

// TODO: Enable when demo
// Scenario(
//   'should navigate to setup MFA screen for valid email and OTP',
//   async ({ I }) => {
//     I.waitForElement('~welcome-background-image', 10);
//     I.see('Enter Defi App');
//     I.tap('~enter-defi-app-button');
//     I.waitForElement('~email-input', 10);

//     // Create a MailSlurp inbox
//     const mailbox = await I.haveNewMailbox();

//     const email = mailbox.emailAddress;

//     // Fill the email field with the MailSlurp inbox email
//     I.fillField('~email-input', email);
//     I.tap('~login-button');

//     // Wait for the OTP email
//     const emailContent = await I.waitForLatestEmail(30);
//     const otpCode = emailContent.body.match(/\d{6}/)[0];

//     // Enter the OTP code
//     I.waitForElement('~otp-input', 5);
//     I.fillField('~otp-input', otpCode);

//     I.see('Set up multi-factor authentication');
//   },
// );
