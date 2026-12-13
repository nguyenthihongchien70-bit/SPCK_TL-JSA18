// Lấy form và các ô nhập liệu trên trang đăng ký
const regForm = document.getElementById("regForm");
const userInput = document.getElementById("regUser");
const emailInput = document.getElementById("regEmail");
const passInput = document.getElementById("regPass");
const confirmInput = document.getElementById("regConfirm");

// Khóa danh sách tài khoản đồng bộ với trang Admin
const ADMIN_ACCOUNTS_KEY = "teknoloj_admin_accounts";

// Tài khoản Admin mặc định để khởi tạo danh sách nếu chưa có
const defaultAdmin = {
  id: 1,
  username: "admin",
  email: "admin@teknoloj.vn",
  password: "123",
  role: "Admin",
  active: true
};

// Đọc an toàn mảng tài khoản từ localStorage
function readAccountsArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// Tính ID tiếp theo lớn hơn ID cao nhất hiện có trong cả hai danh sách
function getNextAccountId(listA, listB) {
  let maxId = 0;
  [...listA, ...listB].forEach((acc) => {
    const numId = Number(acc && acc.id);
    if (!Number.isNaN(numId) && numId > maxId) {
      maxId = numId;
    }
  });
  return maxId + 1;
}

// Xử lý tạo tài khoản mới khi submit form đăng ký
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = userInput ? userInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const password = passInput ? passInput.value : "";
    const confirmPass = confirmInput ? confirmInput.value : "";

    // Kiểm tra tính hợp lệ của thông tin đăng ký
    if (username.length < 2) {
      alert("Tên người dùng phải có ít nhất 2 ký tự!");
      if (userInput) userInput.focus();
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Vui lòng nhập địa chỉ email hợp lệ!");
      if (emailInput) emailInput.focus();
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      if (passInput) passInput.focus();
      return;
    }

    if (password !== confirmPass) {
      alert("Xác nhận mật khẩu không khớp!");
      if (confirmInput) confirmInput.focus();
      return;
    }

    const users = readAccountsArray("users");
    const adminAccounts = readAccountsArray(ADMIN_ACCOUNTS_KEY);

    if (adminAccounts.length === 0) {
      adminAccounts.push(defaultAdmin);
    }

    const normalizedUser = username.toLowerCase();
    const normalizedEmail = email.toLowerCase();

    // Kiểm tra trùng tên đăng nhập hoặc email ở cả "users" và "teknoloj_admin_accounts"
    const existedInUsers = users.some(
      (u) =>
        String(u.username || "").trim().toLowerCase() === normalizedUser ||
        String(u.email || "").trim().toLowerCase() === normalizedEmail
    );
    const existedInAdmin = adminAccounts.some(
      (u) =>
        String(u.username || "").trim().toLowerCase() === normalizedUser ||
        String(u.email || "").trim().toLowerCase() === normalizedEmail
    );

    if (existedInUsers || existedInAdmin) {
      alert("Tên đăng nhập hoặc email đã được sử dụng!");
      return;
    }

    // Tạo tài khoản mới với vai trò User và trạng thái hoạt động
    const newId = getNextAccountId(users, adminAccounts);
    const newAccount = {
      id: newId,
      username,
      email,
      password,
      role: "User",
      active: true
    };

    users.push(newAccount);
    adminAccounts.push({
      id: newId,
      username,
      email,
      password,
      role: "User",
      active: true
    });

    // Lưu đồng bộ vào localStorage và tự đăng nhập luôn tài khoản vừa tạo
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem(ADMIN_ACCOUNTS_KEY, JSON.stringify(adminAccounts));
    localStorage.setItem("currentUser", JSON.stringify(newAccount));

    alert("Tạo tài khoản thành công!");
    window.location.href = "Home.html";
  });
}