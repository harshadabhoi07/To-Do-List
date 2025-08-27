const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categorySelect = document.getElementById("category-select");
const prioritySelect = document.getElementById("priority-select");
const tasksContainer = document.getElementById("tasks-container");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const category = categorySelect.value;
  const priority = prioritySelect.value;

  const taskCard = createTaskCard(taskText, category, priority);
  tasksContainer.prepend(taskCard);
  taskForm.reset();
});

function createTaskCard(text, category, priority) {
  const card = document.createElement("div");
  card.className = `task-card priority-${priority}`;

  const title = document.createElement("div");
  title.className = "task-title";
  title.textContent = text;

  const controls = document.createElement("div");
  controls.className = "controls";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.className = "complete-btn small";
  completeBtn.onclick = () => toggleComplete(card, title);

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn small";
  editBtn.onclick = () => editTask(title);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn small";
  deleteBtn.onclick = () => deleteTask(card);

  const categoryTag = document.createElement("span");
  categoryTag.textContent = capitalize(category);
  categoryTag.className = `category-tag category-${category}`;

  controls.append(completeBtn, editBtn, deleteBtn, categoryTag);

  card.append(title, controls);
  return card;
}

function toggleComplete(card, title) {
  title.classList.toggle("task-title-complete");
  card.classList.add("task-complete-animation");
  setTimeout(() => {
    card.classList.remove("task-complete-animation");
  }, 500);
}

function deleteTask(card) {
  card.classList.add("task-delete-animation");
  card.addEventListener("animationend", () => card.remove());
}

function editTask(titleElement) {
  const newText = prompt("Edit task", titleElement.textContent);
  if (newText !== null && newText.trim() !== "") {
    titleElement.textContent = newText.trim();
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
