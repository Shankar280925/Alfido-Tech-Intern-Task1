const defaultTaskInput = document.getElementById("defaultTaskInput");
const addDefaultBtn = document.getElementById("addDefaultBtn");
const defaultTaskList = document.getElementById("defaultTaskList");

const datePicker = document.getElementById("datePicker");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

/* STATE */
let defaultTasks = [];
let tasksByDate = {};

/* Set today */
datePicker.value = new Date().toISOString().split("T")[0];

/* Events */
addDefaultBtn.onclick = addDefaultTask;
addTaskBtn.onclick = addDayTask;
datePicker.onchange = renderDayTasks;

/* Init */
renderDefaultTasks();
renderDayTasks();

/* ---------- DEFAULT TASKS ---------- */

function addDefaultTask() {
  const text = defaultTaskInput.value.trim();
  if (!text) return alert("Enter a default task");

  defaultTasks.push(text);
  defaultTaskInput.value = "";
  renderDefaultTasks();
  renderDayTasks();
}

function renderDefaultTasks() {
  defaultTaskList.innerHTML = "";

  defaultTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item default";

    const span = document.createElement("span");
    span.textContent = task;
    span.onclick = () => li.classList.toggle("completed");

    const actions = document.createElement("div");
    actions.className = "actions";

    const edit = document.createElement("span");
    edit.textContent = "✏";
    edit.onclick = () => {
      const updated = prompt("Edit default task:", task);
      if (updated) {
        defaultTasks[index] = updated;
        renderDefaultTasks();
        renderDayTasks();
      }
    };

    const del = document.createElement("span");
    del.textContent = "❌";
    del.onclick = () => {
      defaultTasks.splice(index, 1);
      renderDefaultTasks();
      renderDayTasks();
    };

    actions.append(edit, del);
    li.append(span, actions);
    defaultTaskList.appendChild(li);
  });
}

/* ---------- DAY TASKS ---------- */

function addDayTask() {
  const text = taskInput.value.trim();
  const date = datePicker.value;
  if (!text) return alert("Enter a task");

  if (!tasksByDate[date]) tasksByDate[date] = [];
  tasksByDate[date].push(text);

  taskInput.value = "";
  renderDayTasks();
}

function renderDayTasks() {
  const date = datePicker.value;
  taskList.innerHTML = "";

  // Show default tasks
  defaultTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item default";

    const span = document.createElement("span");
    span.textContent = task;
    span.onclick = () => li.classList.toggle("completed");

    li.appendChild(span);
    taskList.appendChild(li);
  });

  // Show day-specific tasks
  (tasksByDate[date] || []).forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item day";

    const span = document.createElement("span");
    span.textContent = task;
    span.onclick = () => li.classList.toggle("completed");

    const actions = document.createElement("div");
    actions.className = "actions";

    const edit = document.createElement("span");
    edit.textContent = "✏";
    edit.onclick = () => {
      const updated = prompt("Edit task:", task);
      if (updated) {
        tasksByDate[date][index] = updated;
        renderDayTasks();
      }
    };

    const del = document.createElement("span");
    del.textContent = "❌";
    del.onclick = () => {
      tasksByDate[date].splice(index, 1);
      renderDayTasks();
    };

    actions.append(edit, del);
    li.append(span, actions);
    taskList.appendChild(li);
  });
}
