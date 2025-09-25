function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
function setCurrentUser(email) {
  localStorage.setItem("currentUser", email);
}
function getCurrentUser() {
  return localStorage.getItem("currentUser");
}
function logoutUser() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
function getUserTodos(email) {
  return JSON.parse(localStorage.getItem("todos_" + email)) || [];
}
function saveUserTodos(email, todos) {
  localStorage.setItem("todos_" + email, JSON.stringify(todos));
}