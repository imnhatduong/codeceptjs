import { Feature, Scenario, pause } from "@codeceptjs/configure";

Feature("ToDo");

Scenario("create todo item", ({ I }) => {
  I.amOnPage("https://todomvc.com/examples/react/dist/");
  I.dontSeeElement(".todo-count");
  I.fillField("What needs to be done?", "Write a guide");
  I.pressKey("Enter");
  I.see("Write a guide", ".todo-list");
  I.see("1 item left", ".todo-count");
  I.saveScreenshot("todo-list.png");
  pause();
});
