Feature('Sample Test');

Scenario('test something', ({ I }) => {
  I.amOnPage('/');
  I.see('Welcome');
});
