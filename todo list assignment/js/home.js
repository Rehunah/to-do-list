class Todo {
  constructor(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }
}

const currentUser = getCurrentUser();
if (!currentUser) {
  window.location.href = "login.html";
}

const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const emptyMsg = document.getElementById("emptyMsg");
const logoutBtn = document.getElementById("logoutBtn");

let todos = getUserTodos(currentUser);

function renderTodos() {
  todoList.innerHTML = "";
  if (todos.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }
  emptyMsg.style.display = "none";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo" + (todo.completed ? " completed" : "");
    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;
    li.appendChild(span);
    const actions = document.createElement("div");
    actions.className = "actions";
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = todo.completed ? "Undo" : "Done";
    toggleBtn.className = "small-btn";
    toggleBtn.onclick = () => {
      todo.completed = !todo.completed;
      saveUserTodos(currentUser, todos);
      renderTodos();
    };
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "small-btn";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", todo.text);
      if (newText) {
        todo.text = newText;
        saveUserTodos(currentUser, todos);
        renderTodos();
      }
    };
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "small-btn";
    delBtn.onclick = () => {
      todos = todos.filter(t => t.id !== todo.id);
      saveUserTodos(currentUser, todos);
      renderTodos();
    };
    actions.appendChild(toggleBtn);
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(actions);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  const newTodo = new Todo(Date.now(), text);
  todos.push(newTodo);
  saveUserTodos(currentUser, todos);
  taskInput.value = "";
  renderTodos();
});

logoutBtn.addEventListener("click", logoutUser);

renderTodos();