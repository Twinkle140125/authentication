
// SIGNUP FUNCTION
function signup() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const error = document.getElementById("signupError");

  error.innerText = "";

  if (!name || !email || !password || !confirmPassword) {
    error.innerText = "All fields are required";
    return;
  }

  // Email format validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    error.innerText = "Invalid email format";
    return;
  }

  if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirmPassword) {
    error.innerText = "Passwords do not match";
    return;
  }

  let user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful!");
  window.location.href = "index.html";
}


// LOGIN FUNCTION
function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  error.innerText = "";

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    error.innerText = "No user found. Please signup.";
    return;
  }

  if (storedUser.email === email && storedUser.password === password) {
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "home.html";
  } else {
    error.innerText = "Invalid email or password";
  }
}


// CHECK AUTH (PROTECTED PAGE)
function checkAuth() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    window.location.href = "index.html";
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("welcome").innerText = "Welcome, " + user.name;
}


// LOGOUT FUNCTION
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}