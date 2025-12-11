import {
  addTask,
  removeTask,
  searchTask,
  countCompletedTasks,
  completeTask,
  getTasks
} from "./taskManager.js";

addTask("Learn JavaScript");
addTask("Practice array methods");
addTask("Build task manager project");

completeTask(1);

console.log("All Tasks:", getTasks());
console.log("Search learn:", searchTask("learn"));
console.log("Completed:", countCompletedTasks());

removeTask(2);

console.log("After Removing Task 2:", getTasks());
