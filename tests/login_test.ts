Feature("Login Test");

Scenario("User can login successfully", async ({ I }) => {
  I.amOnPage("/login");
  I.fillField("#username", "testuser");
  I.fillField("#password", "password123");
  I.click("#loginButton");
  I.see("Welcome");
});
