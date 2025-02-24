Feature('Welcome Screen');

Scenario('should display welcome screen elements', async ({ I }) => {
  I.waitForElement('~welcome-background-image', 10);
  I.seeElement('~welcome-background-image');
  I.see('Join 12.4K+ people using Defi App');
  I.see('Welcome to Defi App');
  I.see(
    'Experience decentralized Finance without the complexities of chains, bridges, and gas.',
  );
  I.see('Enter Defi App');
});

Scenario('should navigate to root stack on button click', async ({ I }) => {
  I.waitForElement('~welcome-background-image', 10);
  I.see('Enter Defi App');
  I.tap('~enter-defi-app-button');
  I.see('Welcome!');
});
