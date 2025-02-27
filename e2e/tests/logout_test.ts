Feature('Logout');

Scenario(
  'should navigate to account screen when tap setting on bottom tab navigator',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-Account', 10);

    I.tap('~tab-bar-button-Account');
    I.see('Account');
  },
);

Scenario(
  'should navigate to login screen when tap sign out on account screen',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-Account', 10);
    I.tap('~tab-bar-button-Account');

    I.waitForElement('~logout-button', 10);
    I.tap('~logout-button');

    I.see('Welcome!');
  },
);
