const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Get tasks from storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Show tasks
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "check";

    div.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""}>
      <p class="${task.done ? "done" : ""}">${task.text}</p>
      <button class="delete">X</button>
    `;

    // Mark as done
    div.querySelector("input").addEventListener("click", () => {
      task.done = !task.done;
      saveTasks();
      showTasks();
    });

    // Delete task
    div.querySelector(".delete").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      showTasks();
    });

    taskList.appendChild(div);
  });
}

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") return;

  tasks.push({ text: text, done: false });
  taskInput.value = "";
  saveTasks();
  showTasks();
});

// Load tasks on refresh
showTasks();