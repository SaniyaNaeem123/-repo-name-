function showLogin() {
  document.getElementById("login").style.left = "0";
  document.getElementById("register").style.left = "100%";
  document.getElementById("btn").style.left = "0";
}

function showRegister() {
  document.getElementById("login").style.left = "-100%";
  document.getElementById("register").style.left = "0";
  document.getElementById("btn").style.left = "50%";
}

function togglePassword(id) {
  const field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function checkStrength(password) {
  const strength = document.getElementById("strength");
  if (password.length < 6) {
    strength.textContent = "Weak password";
    strength.style.color = "red";
  } else if (password.match(/[A-Za-z]/) && password.match(/[0-9]/)) {
    strength.textContent = "Medium strength";
    strength.style.color = "orange";
  } else if (password.match(/[A-Z]/) && password.match(/[a-z]/) && password.match(/[0-9]/) && password.length >= 8) {
    strength.textContent = "Strong password";
    strength.style.color = "green";
  } else {
    strength.textContent = "";
  }
}

function previewImage(event) {
  const output = document.getElementById("preview");
  output.src = URL.createObjectURL(event.target.files[0]);
  output.style.display = "block";
}

function register(event) {
  event.preventDefault();
  const username = document.getElementById("reg-user").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-pass").value;
  const confirm = document.getElementById("reg-confirm").value;
  const error = document.getElementById("regError");

  if (password !== confirm) {
    error.textContent = "Passwords do not match!";
    return;
  }

  const profilePic = document.getElementById("profile-pic").files[0];
  const reader = new FileReader();
  reader.onloadend = function () {
    const user = { username, email, password, image: reader.result };
    localStorage.setItem("user", JSON.stringify(user));
    error.textContent = "";
    showToast("Registration successful!");
    showLogin();
  };
  if (profilePic) {
    reader.readAsDataURL(profilePic);
  } else {
    const user = { username, email, password, image: null };
    localStorage.setItem("user", JSON.stringify(user));
    error.textContent = "";
    showToast("Registration successful!");
    showLogin();
  }
}

function login(event) {
  event.preventDefault();
  const username = document.getElementById("login-user").value.trim();
  const password = document.getElementById("login-pass").value;
  const error = document.getElementById("loginError");
  const remember = document.getElementById("rememberMe").checked;

  const savedUser = JSON.parse(localStorage.getItem("user"));
  if (savedUser && savedUser.username === username && savedUser.password === password) {
    error.textContent = "";
    showWelcome(savedUser);
    if (remember) {
      localStorage.setItem("session", username);
    }
    showToast("Logged in successfully!");
  } else {
    error.textContent = "Invalid username or password!";
  }
}

function showWelcome(user) {
  document.getElementById("authBox").style.display = "none";
  const logoutBox = document.getElementById("logoutBox");
  logoutBox.style.display = "block";
  document.getElementById("currentUser").textContent = user.username;
  const userPic = document.getElementById("userPic");
  if (user.image) {
    userPic.src = user.image;
    userPic.style.display = "block";
  } else {
    userPic.style.display = "none";
  }
}

function logout() {
  document.getElementById("logoutBox").style.display = "none";
  document.getElementById("authBox").style.display = "block";
  localStorage.removeItem("session");
  showLogin();
  showToast("Logged out successfully!");
}

window.onload = function () {
  const session = localStorage.getItem("session");
  const savedUser = JSON.parse(localStorage.getItem("user"));
  if (session && savedUser && savedUser.username === session) {
    showWelcome(savedUser);
  }
};
