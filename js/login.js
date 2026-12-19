// import { getSession, initHeader } from './common.js';

// const session = getSession();

const email = document.getElementById("email");
const password = document.getElementById("password");
const loginForm = document.getElementById("login-form");
const error_login = document.getElementById("login-error");

const user_face = {
  email: "user@app.com",
  password: "user123",
  nom: "user",
  role: "user",
};

const admin_face = {
  email: "admin@app.com",
  password: "admin123",
  nom: "admin",
  role: "admin",
};
let account_data;

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (
    (email.value.trim().toLowerCase() === user_face.email &&
      password.value === user_face.password) ||
    (email.value.trim().toLowerCase() === admin_face.email &&
      password.value === admin_face.password)
  ) {
    error_login.classList.add("d-none");
    if (email.value.trim().toLowerCase() === user_face.email) {
      account_data = {
        email: user_face.email,
        nom: user_face.nom,
        role: user_face.role,
      };
    } else if (email.value.trim().toLowerCase() === admin_face.email) {
      account_data = {
        email: admin_face.email,
        nom: admin_face.nom,
        role: admin_face.role,
      };

      document.querySelectorAll(".admin-only").forEach((e) => {
        e.classList.add("d-none");
      });
    }
    localStorage.setItem("session", JSON.stringify(account_data));
    window.location.href = "index.html";
  } else error_login.classList.remove("d-none");
});
