let tasks = ["Study", "Workout"];
console.log("Initial array:", tasks);

const list = document.getElementById("list");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");

function renderTasks() {
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    list.innerHTML += "<li>" + tasks[i] + "</li>";
  }
}

function addTask(task) {
  if (task.trim() !== "") {
    tasks.push(task);
    console.log("Added task:", task);
    console.log("Current tasks:", tasks);
    renderTasks();
  }
}

function removeLast() {
  if (tasks.length > 0) {
    let removed = tasks.pop();
    console.log("Removed task:", removed);
    console.log("Current tasks:", tasks);
    renderTasks(); // Re-render UI
  }
}

addBtn.addEventListener("click", () => {
  addTask(taskInput.value);
  taskInput.value = "";
});

removeBtn.addEventListener("click", () => {
  removeLast();
});

renderTasks();

