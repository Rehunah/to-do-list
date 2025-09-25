document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");
  if (!firstName || !lastName || !email || !password) {
    message.textContent = "Please fill in all fields.";
    return;
  }
  let users = getUsers();
  if (users.find(u => u.email === email)) {
    message.textContent = "Email already registered.";
    return;
  }
  const newUser = { firstName, lastName, email, password };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(email);
  window.location.href = "home.html";
});