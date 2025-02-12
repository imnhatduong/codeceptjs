const { I } = inject();

// Step definitions for the basic.feature file

Given("the user is on the login page", () => {
  I.amOnPage("https://the-internet.herokuapp.com/login");
});

When("the user enters valid credentials", () => {
  I.fillField("username", "tomsmith");
  I.fillField("password", "SuperSecretPassword!");
});

When("the user enters invalid credentials", () => {
  I.fillField("username", "invalidUser");
  I.fillField("password", "invalidPassword");
});

When("the user clicks the login button", () => {
  I.click("button[type='submit']");
});

Then("the user should be redirected to the dashboard", () => {
  I.seeInCurrentUrl("/secure");
  I.see("You logged into a secure area!");
});

Then("the user should see an error message", () => {
  I.see("Your username is invalid!");
});

Given("the user is logged in", () => {
  I.amOnPage("https://the-internet.herokuapp.com/login");
  I.fillField("username", "tomsmith");
  I.fillField("password", "SuperSecretPassword!");
  I.click("button[type='submit']");
  I.seeInCurrentUrl("/secure");
  I.see("You logged into a secure area!");
});

When("the user clicks the logout button", () => {
  I.click("a[href='/logout']");
});

Then("the user should be redirected to the login page", () => {
  I.seeInCurrentUrl("/login");
  I.see("You logged out of the secure area!");
});
