
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const feedbackMsg = document.getElementById("feedbackMsg");
const resetBtn = document.getElementById("resetBtn");

let totalTasks = 0;
let completedTasks = 0;

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    feedbackMsg.innerText = "⚠️ Please enter a task first!";
    feedbackMsg.style.color = "#dc3545"; // Red feedback
    return;
  }

  const li = document.createElement("li");
  
  const span = document.createElement("span");
  span.innerText = taskText;

  span.addEventListener("click", function () {
    li.classList.toggle("completed"); // Visual feedback update
    if (li.classList.contains("completed")) {
      completedTasks++;
    } else {
      completedTasks--;
    }
    updateStats();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "✕";
  deleteBtn.className = "delete-btn";
  
  deleteBtn.addEventListener("click", function () {
    if (li.classList.contains("completed")) {
      completedTasks--;
    }
    taskList.removeChild(li);
    totalTasks--;
    updateStats();
    showFeedback("Task deleted!", "#6c757d");
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  totalTasks++;
  updateStats();
  taskInput.value = "";
  showFeedback("✓ Task added successfully!", "#28a745");
}

function updateStats() {
  totalCount.innerText = totalTasks;
  completedCount.innerText = completedTasks;
}

function showFeedback(msg, color) {
  feedbackMsg.innerText = msg;
  feedbackMsg.style.color = color;
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask(); 
  }
});

resetBtn.addEventListener("click", function () {
  taskList.innerHTML = "";
  totalTasks = 0;
  completedTasks = 0;
  updateStats();
  showFeedback("All tasks cleared!", "#dc3545");
});