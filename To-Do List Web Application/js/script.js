const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const taskTable = document.getElementById('taskTable');
const statusFilter = document.getElementById('statusFilter');

let tasks = [];
let currentFilter = 'all';
let editIndex = null; // penanda task yang sedang di-edit

function renderTasks() {
  taskTable.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'done') return task.completed;
    if (currentFilter === 'pending') return !task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskTable.innerHTML = '<tr><td colspan="4" class="no-task">No task found</td></tr>';
    return;
  }

  filteredTasks.forEach((task, index) => {
    const realIndex = tasks.indexOf(task); // untuk akses index asli walau difilter

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.date}</td>
      <td>${task.completed ? '✅ Done' : '⏳ Pending'}</td>
      <td>
        <button onclick="toggleTask(${realIndex})">✔️</button>
        <button onclick="editTask(${realIndex})">✏️</button>
        <button onclick="deleteTask(${realIndex})">🗑️</button>
      </td>
    `;
    taskTable.appendChild(row);
  });
}

function addTask() {
  const name = taskInput.value.trim();
  const date = dateInput.value;

  if (!name || !date) return;

  // mode edit
  if (editIndex !== null) {
    tasks[editIndex].name = name;
    tasks[editIndex].date = date;
    editIndex = null;
    addBtn.textContent = '+';
  } else {
    // mode tambah task
    tasks.push({ name, date, completed: false });
  }

  taskInput.value = '';
  dateInput.value = '';
  renderTasks();
}

function deleteAllTasks() {
  tasks = [];
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  taskInput.value = tasks[index].name;
  dateInput.value = tasks[index].date;
  editIndex = index;
  addBtn.textContent = 'Update';
}

statusFilter.addEventListener('change', (e) => {
  currentFilter = e.target.value;
  renderTasks();
});

addBtn.addEventListener('click', addTask);
deleteAllBtn.addEventListener('click', deleteAllTasks);

renderTasks();

