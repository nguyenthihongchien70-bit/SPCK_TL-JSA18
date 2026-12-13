// Khóa lưu danh sách tài khoản quản trị/hệ thống trong localStorage
const ACCOUNTS_STORAGE_KEY = "teknoloj_admin_accounts";

// Danh sách tài khoản mặc định nếu localStorage chưa có dữ liệu
const defaultAccounts = [
  { id: 1, username: "admin", email: "admin@teknoloj.vn", password: "123", role: "Admin", active: true },
  { id: 2, username: "minh_tech", email: "minh.tech@example.com", password: "123", role: "User", active: true },
  { id: 3, username: "lan_nguyen", email: "lan.nguyen@example.com", password: "123", role: "User", active: false }
];

// Đọc danh sách tài khoản từ localStorage; nếu trống thì khởi tạo mặc định rồi trả về
function getAccounts() {
  const saved = JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY));
  if (Array.isArray(saved) && saved.length > 0) return saved;
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(defaultAccounts));
  return [...defaultAccounts];
}

// Kiểm tra vai trò có phải Admin hay không (bỏ qua chữ hoa/thường và khoảng trắng thừa)
function isAdminRole(role) {
  return String(role || "").trim().toLowerCase() === "admin";
}

// Bảo vệ trang Admin: nếu không có phiên Admin hợp lệ thì chuyển hướng về Login.html
function requireAdmin() {
  let adminSession = null;
  let currentUser = null;
  try {
    adminSession = JSON.parse(localStorage.getItem("teknoloj_current_admin"));
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
  } catch (e) {}

  // Ưu tiên phiên admin chuyên biệt; nếu không có thì kiểm tra currentUser đang hoạt động và có quyền Admin
  const activeUser =
    adminSession && isAdminRole(adminSession.role)
      ? adminSession
      : currentUser && currentUser.active !== false && isAdminRole(currentUser.role)
        ? currentUser
        : null;

  if (!activeUser) {
    window.location.href = "Login.html";
  }
}

// Xóa thông tin phiên đăng nhập và quay lại trang Login.html
function logoutAdmin() {
  localStorage.removeItem("teknoloj_current_admin");
  localStorage.removeItem("currentUser");
  window.location.href = "Login.html";
}