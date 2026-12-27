// Tự động bọc trong IIFE để tránh làm rò rỉ biến ra phạm vi toàn cục (global)
(function () {
  // Lấy thông tin người dùng hiện tại từ localStorage (ưu tiên currentUser, dự phòng teknoloj_current_admin)
  function getCurrentUser() {
    try {
      const current = JSON.parse(localStorage.getItem("currentUser"));
      if (current && current.username) return current;
      const admin = JSON.parse(localStorage.getItem("teknoloj_current_admin"));
      if (admin && admin.username) return admin;
      return null;
    } catch (e) {
      return null;
    }
  }

  // Đếm tổng số lượng sản phẩm hiện có trong giỏ hàng
  function getCartTotalQty() {
    try {
      const cart = JSON.parse(localStorage.getItem("teknoloj_cart"));
      if (!Array.isArray(cart)) return 0;
      return cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    } catch (e) {
      return 0;
    }
  }

  // Kiểm tra tài khoản hiện tại có phải Admin không
  function isAdminUser(user) {
    return Boolean(user && String(user.role || "").trim().toLowerCase() === "admin");
  }

  // Cập nhật giao diện thanh navbar theo trạng thái đăng nhập và quyền hạn
  function renderNavbarAuth() {
    const navCollapse = document.getElementById("navbarNavDropdown");
    if (!navCollapse) return;

    const navList = navCollapse.querySelector(".navbar-nav");
    const currentUser = getCurrentUser();
    const admin = isAdminUser(currentUser);

    // Chèn mục "Trang Admin" nếu là Admin
    if (navList) {
      const existingAdminItem = document.getElementById("navAdminItem");
      if (admin && !existingAdminItem) {
        const li = document.createElement("li");
        li.className = "nav-item";
        li.id = "navAdminItem";
        const isCurrentAdminPage = window.location.pathname.toLowerCase().endsWith("admin.html");
        li.innerHTML = `<a class="nav-link ${isCurrentAdminPage ? "active fw-medium" : "text-warning fw-semibold"}" href="Admin.html">Trang Admin</a>`;
        navList.appendChild(li);
      } else if (!admin && existingAdminItem) {
        existingAdminItem.remove();
      }
    }

    // Lấy vùng chứa nút bên phải Navbar và thêm nút Giỏ hàng (kèm số lượng)
    const authContainer = navCollapse.querySelector(":scope > div.d-flex");
    if (!authContainer) return;

    const cartQty = getCartTotalQty();
    const cartBtnHtml = `
      <a href="Cart.html" class="btn btn-outline-primary btn-sm px-2 position-relative" title="Giỏ hàng">
        <i class="bi bi-cart3"></i>
        <span id="navCartBadge" class="badge bg-danger rounded-pill ms-1">${cartQty}</span>
      </a>
    `;

    if (!currentUser) {
      if (!document.getElementById("navCartBadge")) {
        authContainer.insertAdjacentHTML("afterbegin", cartBtnHtml);
      }
      return;
    }

    authContainer.innerHTML = `
      ${cartBtnHtml}
      <span class="navbar-text text-light small me-1 d-flex align-items-center">
        <i class="bi bi-person-circle me-1 text-primary"></i>${currentUser.username}
      </span>
      ${admin ? '<a href="Admin.html" class="btn btn-warning btn-sm px-3 fw-medium">Admin</a>' : ""}
      <button type="button" class="btn btn-outline-light btn-sm px-3" id="navLogoutBtn">Đăng xuất</button>
    `;

    const logoutBtn = document.getElementById("navLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("teknoloj_current_admin");
        window.location.href = "Login.html";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderNavbarAuth);
  } else {
    renderNavbarAuth();
  }
})();