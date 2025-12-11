let tasks = [];

function addTask(title) {
  const newTask = {
    id: tasks.length === 0 ? 1 : Math.max(...tasks.map(t => t.id)) + 1,
    title,
    completed: false
  };
  tasks = [...tasks, newTask];
  return newTask;
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  return tasks;
}

function searchTask(keyword) {
  return tasks.filter(t =>
    t.title.toLowerCase().includes(keyword.toLowerCase())
  );
}

function countCompletedTasks() {
  return tasks.reduce((c, t) => t.completed ? c + 1 : c, 0);
}

function completeTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: true } : t
  );
  return tasks;
}

function getTasks() {
  return tasks;
}

export {
  addTask,
  removeTask,
  searchTask,
  countCompletedTasks,
  completeTask,
  getTasks
};
