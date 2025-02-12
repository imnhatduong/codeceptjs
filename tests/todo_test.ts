Feature("ToDo");

Scenario("create todo item", ({ I }) => {
  I.createTodoItem("Write a guide");
  const count = I.getTodoCount();
  I.see("1 item left", ".todo-count");
  I.saveScreenshot("todo-list.png");
});
