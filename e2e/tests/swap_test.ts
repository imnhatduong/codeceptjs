Feature('Swap');

Scenario(
  'should open tab bar more actions sheet when tap bottom tab more actions',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);

    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~sheet-overlay', 10);
    I.see('Swap');
    I.see('Exchange one asset for another');
    I.see('Earn');
    I.see('Grow your assets by earning interest');
    I.see('Trade');
    I.see('Grow your assets by earning interest');
    I.see('Deposit');
    I.see('Deposit crypto or cash');
    I.see('Withdraw');
    I.see('Withdraw crypto or cash');
  },
);

Scenario(
  'should close tab bar more actions sheet when tap outside of the sheet',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~sheet-overlay', 10);
    I.tap('~sheet-overlay');
  },
);

Scenario(
  'should navigate to swap screen when tap more actions item swap',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~more-actions-sheet-item-Swap', 10);
    I.tap('~more-actions-sheet-item-Swap');

    I.waitForElement('~close-button', 10);
    I.see('Swap');
  },
);

Scenario(
  'should open token selection sheet when tap input token select button',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~more-actions-sheet-item-Swap', 10);
    I.tap('~more-actions-sheet-item-Swap');

    I.waitForElement('~input-select-token-button', 10);
    I.tap('~input-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.see('Search tokens...');
    I.seeElement('~search-tokens-input');
    I.seeElement('~token-list');
  },
);

Scenario(
  'should open token selection sheet when tap output token select button',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~more-actions-sheet-item-Swap', 10);
    I.tap('~more-actions-sheet-item-Swap');

    I.waitForElement('~output-select-token-button', 10);
    I.tap('~output-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.see('Search tokens...');
    I.seeElement('~search-tokens-input');
    I.seeElement('~token-list');
  },
);

Scenario(
  'should close token selection sheet when tap token want to swap',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~more-actions-sheet-item-Swap', 10);
    I.tap('~more-actions-sheet-item-Swap');

    I.waitForElement('~input-select-token-button', 10);
    I.tap('~input-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.tap('~token-item-0');

    I.dontSeeElement('~sheet-overlay');

    I.waitForElement('~output-select-token-button', 10);
    I.tap('~output-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.tap('~token-item-2');

    I.dontSeeElement('~sheet-overlay');
  },
);

Scenario(
  'should enter amount to swap when tap token want to swap',
  async ({ I }) => {
    I.waitForElement('~welcome-background-image', 10);
    I.see('Enter Defi App');
    I.tap('~enter-defi-app-button');
    I.waitForElement('~email-input', 10);

    I.fillField('~email-input', 'nhat.duong@asnet.com.vn');
    I.tap('~login-button');

    pause();

    I.waitForElement('~tab-bar-button-SwapPlaceholder', 10);
    I.tap('~tab-bar-button-SwapPlaceholder');

    I.waitForElement('~more-actions-sheet-item-Swap', 10);
    I.tap('~more-actions-sheet-item-Swap');

    I.waitForElement('~input-select-token-button', 10);
    I.tap('~input-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.tap('~token-item-0');

    I.dontSeeElement('~sheet-overlay');

    I.waitForElement('~output-select-token-button', 10);
    I.tap('~output-select-token-button');

    I.waitForElement('~sheet-overlay', 10);
    I.tap('~token-item-2');

    I.dontSeeElement('~sheet-overlay');

    I.waitForElement('~input-amount-input', 10);
    I.tap('~input-amount-input');
    I.waitForElement('~auto-fill-MAX', 10);
    I.tap('~auto-fill-MAX');

    I.seeElement('~swap-error-message');
  },
);
