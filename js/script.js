// Theme persistence
const toggleTheme = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

toggleTheme.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});

// Product card
const image = document.getElementById("productImage");
const imageError = document.getElementById("imageError");

image.onerror = () => {
  image.style.display = "none";
  imageError.classList.remove("hidden");
};

document.getElementById("addToCart").addEventListener("click", () => {
  document.getElementById("cartMessage").textContent = "✅ Product added to cart!";
});

// Form validation
const form = document.getElementById("registerForm");
const successMsg = document.getElementById("formSuccess");

function showError(input, message) {
  const small = input.parentElement.querySelector("small");
  small.textContent = message;
  input.classList.add("invalid");
}

function clearError(input) {
  const small = input.parentElement.querySelector("small");
  small.textContent = "";
  input.classList.remove("invalid");
}

function validateName() {
  const name = document.getElementById("fullName");
  name.value.trim() === ""
    ? showError(name, "Full name is required")
    : clearError(name);
}

function validateEmail() {
  const email = document.getElementById("email");
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  !pattern.test(email.value)
    ? showError(email, "Enter a valid email")
    : clearError(email);
}

function validatePassword() {
  const pass = document.getElementById("password");
  pass.value.length < 8
    ? showError(pass, "Password must be at least 8 characters")
    : clearError(pass);
}

function validateConfirmPassword() {
  const pass = document.getElementById("password");
  const confirm = document.getElementById("confirmPassword");
  pass.value !== confirm.value
    ? showError(confirm, "Passwords do not match")
    : clearError(confirm);
}

document.querySelectorAll("input").forEach(input => {
  input.addEventListener("blur", () => {
    if (input.id === "fullName") validateName();
    if (input.id === "email") validateEmail();
    if (input.id === "password") validatePassword();
    if (input.id === "confirmPassword") validateConfirmPassword();
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();

  validateName();
  validateEmail();
  validatePassword();
  validateConfirmPassword();

  if (document.querySelectorAll(".invalid").length === 0) {
    form.reset();
    successMsg.textContent = "🎉 Registration successful!";
  }
});

// Password toggle
document.querySelectorAll(".toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
    btn.textContent = input.type === "password" ? "Show" : "Hide";
  });
});
