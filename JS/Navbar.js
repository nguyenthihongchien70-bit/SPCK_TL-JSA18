const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const navbarCollapse = document.getElementById("navbarNavDropdown");

if (navbarCollapse && currentUser) {
  const authArea = navbarCollapse.querySelector(".d-flex.gap-2");

  if (authArea) {
    authArea.innerHTML = `
      <span class="btn btn-outline-light btn-sm px-3 disabled border-0 text-white">
        <i class="bi bi-person-circle me-1"></i>${currentUser.username}
      </span>
      <button type="button" id="logoutBtn" class="btn btn-danger btn-sm px-3">
        Đăng xuất
      </button>
    `;

    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("currentUser");
      window.location.href = "Login.html";
    });
  }
}