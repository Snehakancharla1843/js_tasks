const fs = require("fs/promises");
const path = require("path");

const TASKS_FILE = path.join(__dirname, "tasks.json");

async function readTasks() {
  const data = await fs.readFile(TASKS_FILE, "utf-8");
  return JSON.parse(data);
}

async function writeTasks(tasks) {
  const json = JSON.stringify(tasks, null, 2);
  await fs.writeFile(TASKS_FILE, json, "utf-8");
}

function createNewTask(tasks, title) {
  const maxId = tasks.reduce((max, task) => (task.id > max ? task.id : max), 0);
  const newTask = {
    id: maxId + 1,
    title,
    completed: false
  };
  return newTask;
}

async function main() {
  try {
    const tasks = await readTasks();

    const newTask = createNewTask(tasks, "Study CAPM with event-driven JS");

    tasks.push(newTask);

    await writeTasks(tasks);

    console.log("Updated tasks:");
    console.log(tasks);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
