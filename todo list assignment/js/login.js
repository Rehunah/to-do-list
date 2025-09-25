document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");
  if (!email || !password) {
    message.textContent = "Please fill in all fields.";
    return;
  }
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    message.textContent = "User not found. Please register first.";
    return;
  }
  setCurrentUser(email);
  window.location.href = "home.html";
});