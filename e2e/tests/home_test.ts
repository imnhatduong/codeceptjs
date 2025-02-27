Feature('Home');

// TODO: Enable when demo
// Scenario(
//   'should navigate to home screen with skip authentication flow',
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
//     I.waitForElement('~remind-me-later-button', 10);
//     I.tap('~remind-me-later-button');
//     I.see('Instantly and securely log in to your account.');
//     I.waitForElement('~remind-me-later-button', 10);
//     I.tap('~remind-me-later-button');
//     I.see('Fund your account');
//     I.waitForElement('~skip-button', 10);
//     I.tap('~skip-button');
//     I.see('Portfolio');

//     pause();
//   },
// );

Scenario(
  'should display other tokens when scrolled list down',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.see('Portfolio');
    I.tap('~search-button');

    I.swipeUp('~asset-search-list', 800, 1200);
  },
);

Scenario(
  'should display tokens match with search value when search',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.see('Portfolio');
    I.tap('~search-button');
    I.waitForElement('~asset-search-list', 10);
    I.fillField('~search-input', 'Bitcoin');
    I.see('Pups (Bitcoin)');
  },
);

Scenario(
  'should navigate to asset details screen when tap on token',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.see('Portfolio');
    I.tap('~search-button');
    I.waitForElement('~asset-search-list', 10);

    I.tap('~item-token-SOL');
    I.wait(5);
    I.see('Solana SOL');
  },
);

Scenario(
  'should navigate to portfolio screen when tap close button',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.see('Portfolio');
    I.tap('~search-button');
    I.waitForElement('~close-button', 10);

    I.tap('~close-button');
    I.see('Portfolio');
  },
);

Scenario(
  'should display tokens match with category when select category',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.see('Portfolio');
    I.tap('~search-button');
    I.waitForElement('~asset-search-list', 10);

    I.tap('~category-1-button');
    I.waitForElement('~asset-search-list', 5);

    I.tap('~category-1-button');
    I.waitForElement('~asset-search-list', 5);
  },
);
