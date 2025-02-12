import Helper from "@codeceptjs/helper";

class TodoHelper extends Helper {
  // Base URL for the Todo app
  todoUrl = "https://todomvc.com/examples/react/dist/";

  // Locators
  todoInput = "input.new-todo";
  todoList = ".todo-list";
  todoCount = ".todo-count";

  async createTodoItem(text) {
    const { Playwright } = this.helpers;

    await Playwright.amOnPage(this.todoUrl);
    await Playwright.fillField(this.todoInput, text);
    await Playwright.pressKey("Enter");

    // Verify the item was created
    await Playwright.see(text, this.todoList);

    return text;
  }

  async getTodoCount() {
    const { Playwright } = this.helpers;
    const count = await Playwright.grabTextFrom(this.todoCount);
    return count;
  }
}

module.exports = TodoHelper;
