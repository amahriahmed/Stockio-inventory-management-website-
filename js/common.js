export function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem("session"));
    return session;
  } catch (erreur) {
    return null;
  }
}

export function applyRoles() {
  const session = getSession();
  if (!session || session.role !== "admin") {
    document.querySelectorAll(".admin-only").forEach((e) => {
      e.classList.add("d-none");
    });
  }
}

export function initHeader() {
  const session = getSession();
  console.log(session);
  const visiteur = document.getElementById("auth-guest");
  const user = document.getElementById("auth-user");
  const user_name = document.getElementById("user-name");
  const logout_btn = document.getElementById("logout-btn");
  if (session) {
    visiteur.classList.add("d-none");
    user.classList.remove("d-none");
    user_name.textContent = session.nom;
  } else {
    visiteur.classList.remove("d-none");
    user.classList.add("d-none");
  }
  logout_btn.addEventListener("click", () => {
    localStorage.removeItem("session");
    window.location.href = "login.html";
  });
  applyRoles();
}

export function requireLogin() {
  const session = getSession();
  if (!session) {
    window.location.replace("login.html");
  }
  return session;
}

export function requireAdmin() {
  const session = getSession();
  if (!session || session.role !== "admin") {
    window.location.replace("login.html");
  }
  return session;
}
