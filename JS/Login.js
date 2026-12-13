// Lấy form đăng nhập trên trang Login.html
const loginForm = document.querySelector("form");

// Tài khoản Admin mặc định để dự phòng khi dữ liệu trống
const defaultAdminAccount = {
  id: 1,
  username: "admin",
  email: "admin@teknoloj.vn",
  password: "123",
  role: "Admin",
  active: true
};

// Đọc an toàn một danh sách mảng từ localStorage; trả về [] nếu lỗi hoặc không phải mảng
function getSafeList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

// Gộp tài khoản từ khóa "users" và "teknoloj_admin_accounts", đảm bảo luôn có tài khoản admin hợp lệ
function getAllAccounts() {
  const users = getSafeList("users");
  const adminAccounts = getSafeList("teknoloj_admin_accounts");
  const merged = [...users];

  adminAccounts.forEach((acc) => {
    const idx = merged.findIndex(
      (u) =>
        String(u.username || "").trim().toLowerCase() === String(acc.username || "").trim().toLowerCase() ||
        String(u.email || "").trim().toLowerCase() === String(acc.email || "").trim().toLowerCase()
    );
    if (idx !== -1) {
      merged[idx] = { ...merged[idx], ...acc };
    } else {
      merged.push(acc);
    }
  });

  const adminIdx = merged.findIndex(
    (u) =>
      String(u.username || "").trim().toLowerCase() === "admin" ||
      String(u.email || "").trim().toLowerCase() === "admin@teknoloj.vn"
  );

  if (adminIdx === -1) {
    merged.unshift(defaultAdminAccount);
  } else if (!merged[adminIdx].password) {
    merged[adminIdx].password = defaultAdminAccount.password;
  }

  localStorage.setItem("users", JSON.stringify(merged));
  return merged;
}

// Chuyển hướng sau đăng nhập: ưu tiên URL đã lưu trước đó (ví dụ trang chi tiết sản phẩm), nếu không thì vào targetUrl
function finishLoginRedirect(targetUrl) {
  const savedRedirect = localStorage.getItem("teknoloj_redirect_after_login");
  localStorage.removeItem("teknoloj_redirect_after_login");
  if (savedRedirect) {
    window.location.href = savedRedirect;
    return;
  }
  window.location.href = targetUrl;
}

// Đồng bộ danh sách tài khoản ngay khi mở trang đăng nhập
getAllAccounts();

// Xử lý khi người dùng gửi form đăng nhập
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const userEl = document.getElementById("loginUser");
    const passEl = document.getElementById("loginPass");
    const userInput = userEl ? userEl.value.trim().toLowerCase() : "";
    const passInput = passEl ? passEl.value.trim() : "";

    // Hỗ trợ đăng nhập nhanh bằng tài khoản admin mặc định ("admin" / "123")
    if (userInput === "admin" && passInput === "123") {
      const adminSession = {
        id: 1,
        username: "admin",
        email: "admin@teknoloj.vn",
        role: "Admin",
        active: true
      };
      localStorage.setItem("currentUser", JSON.stringify(adminSession));
      localStorage.setItem("teknoloj_current_admin", JSON.stringify({
        id: 1,
        username: "admin",
        email: "admin@teknoloj.vn",
        role: "Admin"
      }));
      finishLoginRedirect("Admin.html");
      return;
    }

    // Tìm tài khoản khớp tên đăng nhập hoặc email và đúng mật khẩu
    const accounts = getAllAccounts();
    const matchedUser = accounts.find(
      (u) =>
        (String(u.username || "").trim().toLowerCase() === userInput ||
          String(u.email || "").trim().toLowerCase() === userInput) &&
        String(u.password || "").trim() === passInput
    );

    if (!matchedUser) {
      alert("Sai tên đăng nhập/email hoặc mật khẩu!");
      return;
    }

    // Chặn đăng nhập nếu tài khoản bị Admin khóa (active === false)
    if (matchedUser.active === false) {
      alert("Tài khoản của bạn đang bị khóa!");
      return;
    }

    const isAdmin = String(matchedUser.role || "").trim().toLowerCase() === "admin";
    localStorage.setItem("currentUser", JSON.stringify(matchedUser));

    if (isAdmin) {
      localStorage.setItem(
        "teknoloj_current_admin",
        JSON.stringify({
          id: matchedUser.id,
          username: matchedUser.username,
          email: matchedUser.email,
          role: "Admin"
        })
      );
      finishLoginRedirect("Admin.html");
    } else {
      localStorage.removeItem("teknoloj_current_admin");
      finishLoginRedirect("Home.html");
    }
  });
}