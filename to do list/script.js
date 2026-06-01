const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const clearCompletedButton = document.querySelector("#clear-completed");

const storageKey = "vanillaTodoTasks";
let tasks = loadTasks();

renderTasks();

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: createTaskId(),
    text,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches(".task-check")) {
    return;
  }

  const taskId = event.target.closest(".task-item").dataset.id;
  const task = tasks.find((item) => item.id === taskId);

  if (task) {
    task.completed = event.target.checked;
    saveTasks();
    renderTasks();
  }
});

taskList.addEventListener("click", (event) => {
  if (!event.target.matches(".remove-task")) {
    return;
  }

  const taskId = event.target.closest(".task-item").dataset.id;
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const taskItem = document.createElement("li");
    taskItem.className = `task-item${task.completed ? " completed" : ""}`;
    taskItem.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} complete`);

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-task";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${task.text}`);

    taskItem.append(checkbox, taskText, removeButton);
    taskList.append(taskItem);
  });

  updateSummary();
}

function updateSummary() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  taskCount.textContent = `${totalTasks} ${totalTasks === 1 ? "task" : "tasks"} (${completedTasks} done)`;
  emptyState.classList.toggle("hidden", totalTasks > 0);
  clearCompletedButton.disabled = completedTasks === 0;
}

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);

  if (!savedTasks) {
    return [];
  }

  try {
    return JSON.parse(savedTasks);
  } catch {
    return [];
  }
}

function createTaskId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
