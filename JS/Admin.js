// Bắt buộc phải là Admin mới được ở lại trang Admin.html, đồng thời khởi tạo hiệu ứng AOS
requireAdmin();
AOS.init({ duration: 500, once: true });

// Gắn sự kiện đăng xuất cho nút Đăng xuất trên thanh điều hướng Admin
const btnLogout = document.getElementById("btnLogout");
if (btnLogout) {
  btnLogout.addEventListener("click", logoutAdmin);
}

// Khóa lưu dữ liệu sản phẩm và tài khoản trong localStorage
const PRODUCT_STORAGE_KEY = "teknoloj_admin_products";
const ACCOUNT_STORAGE_KEY = "teknoloj_admin_accounts";

// Danh sách sản phẩm dự phòng nếu cả localStorage và Products.js đều chưa có dữ liệu
const fallbackProducts = [
  { id: 1, name: "Card Đồ Họa GeForce RTX-5090 32GB", type: "Linh kiện", price: 0, description: "Card đồ họa đầu bảng cho render 3D, AI và gaming độ phân giải cao.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxvDCs2RnzFjqy5MmLDBh-P9-45eIEhr_bfJ0qBtZlrw&s=10", status: "hidden", inStock: false },
  { id: 2, name: "ASUS ROG Strix G16 (2025)", type: "Laptop", price: 53990000, description: "Laptop gaming màn hình 16 inch hiệu năng cao, tản nhiệt tối ưu cho chơi game và làm đồ họa.", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTXuUtTMRm2wifVO-Qx2KGTklro4PRyAFtgzZ40mgsZkVecGDpQK4PbBnsu5ndrkEP7sLm6aTOwe_vY8VyS4pjctBgmG6kk83feTPx1IyVv1SvJalqj5HqV8sDNJqMZzEzYAzUq0HQgIw&usqp=CAc", status: "active", inStock: true },
  { id: 3, name: "PC GAMING Core i5 10400F | RAM 8G | GTX 750Ti", type: "PC Bộ", price: 10970000, description: "Bộ PC tối ưu chi phí cho học tập, văn phòng và các tựa game phổ thông ổn định.", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUR7_994dNxN4m9Dl-TOoajbS6KqfnsycY73UnKIMGw-NpDT6YgYkmhiC9eJzTFpbE2_P6_Q14nhztvYMK8oaA2vSOGEKyhChpxZBi9JUwwVaorEAXPLNhncRKHwYrskZe--8UQX5B&usqp=CAc", status: "active", inStock: true },
  { id: 4, name: "CPU Intel Core i9 14900K | 6.0GHz, 24 Cores", type: "Linh kiện", price: 14090000, description: "Vi xử lý 24 nhân xung nhịp cao, xử lý mượt tác vụ đa luồng, biên tập video và gaming.", img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHCTpKcpFxAxBdQULW0a6bs_MmI4tPTjTxLOQ6_O0j13YVWcLNplfIHTHsEI-7-Car54uX9gIUxTRArBsCIicX6Qj_Hrae-YkjS6pqZuPPGJIDEjAFIYzoE81-FxQsywpZzpHWvw&usqp=CAc", status: "active", inStock: true }
];

// Đọc an toàn mảng JSON từ localStorage
function readJsonArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// Trả về mô tả sản phẩm nếu đã nhập, hoặc tự tạo câu mô tả mặc định theo tên và danh mục
function getDefaultProductDesc(p) {
  if (p && typeof p.description === "string" && p.description.trim() !== "") {
    return p.description.trim();
  }
  const name = p && p.name ? p.name : "Sản phẩm";
  const type = p && p.type ? p.type : "Linh kiện";
  return `${name} thuộc nhóm ${type} chính hãng tại TeknoloJ, bảo hành rõ ràng và hỗ trợ tư vấn trực tiếp.`;
}

// Khởi tạo danh sách sản phẩm cho trang Admin và lưu vào localStorage
function initAdminProducts() {
  const saved = readJsonArray(PRODUCT_STORAGE_KEY);
  if (saved.length > 0) {
    return saved.map((p, idx) => ({
      ...p,
      id: p.id || idx + 1,
      description: getDefaultProductDesc(p)
    }));
  }

  const sourceList = (typeof products !== "undefined" && Array.isArray(products) && products.length > 0)
    ? products
    : fallbackProducts;

  const mapped = sourceList.map((p, idx) => ({
    id: p.id || idx + 1,
    name: p.name || "Sản phẩm",
    type: p.type || "Linh kiện",
    price: Number(p.price) || 0,
    description: getDefaultProductDesc(p),
    img: p.img || "",
    status: p.status || (p.inStock === false ? "hidden" : "active"),
    inStock: p.inStock !== false
  }));

  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(mapped));
  return mapped;
}

// Khởi tạo danh sách tài khoản trên Admin, gộp thêm người dùng vừa đăng ký từ khóa "users"
function initAdminAccounts() {
  const baseAccounts = typeof getAccounts === "function" ? getAccounts() : [];
  const registeredUsers = readJsonArray("users");
  const merged = [...baseAccounts];

  registeredUsers.forEach((u) => {
    if (!u || !u.username) return;
    const uName = String(u.username).trim().toLowerCase();
    const uEmail = String(u.email || "").trim().toLowerCase();
    const foundIdx = merged.findIndex(
      (acc) =>
        String(acc.username || "").trim().toLowerCase() === uName ||
        (uEmail && String(acc.email || "").trim().toLowerCase() === uEmail)
    );

    if (foundIdx === -1) {
      merged.push({
        id: u.id || merged.length + 1,
        username: u.username,
        email: u.email || "",
        password: u.password || "123",
        role: u.role || "User",
        active: u.active !== false
      });
    } else if (u.password) {
      merged[foundIdx] = { ...merged[foundIdx], password: u.password };
    }
  });

  localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(merged));
  return merged;
}

let adminProducts = initAdminProducts();
let adminAccounts = initAdminAccounts();

// Lưu thay đổi sản phẩm và đồng bộ luôn danh sách "products" (bỏ sản phẩm đã xóa mềm/xóa vĩnh viễn)
function saveAdminProducts() {
  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(adminProducts));
  const catalogList = adminProducts
    .filter(p => p.status !== "deleted")
    .map(p => ({
      ...p,
      inStock: p.status === "active" && p.inStock !== false
    }));
  localStorage.setItem("products", JSON.stringify(catalogList));
}

// Lưu thay đổi tài khoản sang cả "teknoloj_admin_accounts" và "users"
function saveAdminAccounts() {
  localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(adminAccounts));
  const usersList = readJsonArray("users");
  adminAccounts.forEach((acc) => {
    const idx = usersList.findIndex(
      (u) =>
        String(u.username || "").trim().toLowerCase() === String(acc.username || "").trim().toLowerCase() ||
        String(u.email || "").trim().toLowerCase() === String(acc.email || "").trim().toLowerCase()
    );
    if (idx !== -1) {
      usersList[idx] = {
        ...usersList[idx],
        username: acc.username,
        email: acc.email,
        role: acc.role,
        active: acc.active
      };
    }
  });
  localStorage.setItem("users", JSON.stringify(usersList));
}

// Định dạng giá bán VNĐ; nếu giá <= 0 thì hiển thị "Liên hệ"
function formatPrice(price) {
  if (!price || price <= 0) return "Liên hệ";
  return Number(price).toLocaleString("vi-VN") + " đ";
}

// Trả về badge trạng thái của sản phẩm trong bảng Admin
function getProductStatusBadge(status) {
  if (status === "active") return '<span class="badge bg-success-subtle text-success">Đang bán</span>';
  if (status === "hidden") return '<span class="badge bg-warning-subtle text-warning">Tạm ngưng</span>';
  return '<span class="badge bg-danger-subtle text-danger">Đã xóa</span>';
}

// Các phần tử DOM cho khu vực quản lý sản phẩm
const adminProductsBody = document.getElementById("adminProductsBody");
const prodStatusFilter = document.getElementById("prodStatusFilter");
const productModalEl = document.getElementById("productModal");
const productModal = productModalEl ? new bootstrap.Modal(productModalEl) : null;
const productForm = document.getElementById("productForm");

// Vẽ bảng danh sách sản phẩm theo bộ lọc trạng thái hiện tại
function renderAdminProducts() {
  if (!adminProductsBody) return;
  const selected = prodStatusFilter ? prodStatusFilter.value : "all";
  const list = selected === "all"
    ? adminProducts
    : adminProducts.filter(p => p.status === selected);

  if (list.length === 0) {
    adminProductsBody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">Không có sản phẩm phù hợp.</td></tr>';
    return;
  }

  adminProductsBody.innerHTML = list.map(p => {
    const descText = getDefaultProductDesc(p);
    return `
      <tr class="${p.status === "deleted" ? "table-light text-muted" : ""}">
        <td class="fw-semibold">#${p.id}</td>
        <td><img src="${p.img}" alt="${p.name}" class="admin-thumb" /></td>
        <td class="fw-medium">${p.name}</td>
        <td><span class="badge bg-primary-subtle text-primary">${p.type}</span></td>
        <td class="fw-semibold text-primary">${formatPrice(p.price)}</td>
        <td class="small text-secondary" style="max-width: 240px;">${descText}</td>
        <td>${getProductStatusBadge(p.status)}</td>
        <td class="text-end text-nowrap">
          <button type="button" class="btn btn-outline-secondary btn-sm me-1" onclick="cycleProductStatus(${p.id})" title="Chuyển trạng thái">
            <i class="bi bi-arrow-repeat"></i>
          </button>
          <button type="button" class="btn btn-outline-primary btn-sm me-1" onclick="editProduct(${p.id})" title="Sửa">
            <i class="bi bi-pencil"></i>
          </button>
          <button type="button" class="btn btn-outline-warning btn-sm me-1" onclick="softDeleteProduct(${p.id})" title="Chuyển sang trạng thái Đã xóa" ${p.status === "deleted" ? "disabled" : ""}>
            <i class="bi bi-archive"></i>
          </button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteProductPermanently(${p.id})" title="Xóa hoàn toàn">
            <i class="bi bi-trash-fill"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Mở modal thêm sản phẩm mới
const btnAddProduct = document.getElementById("btnAddProduct");
if (btnAddProduct && productModal && productForm) {
  btnAddProduct.addEventListener("click", () => {
    document.getElementById("productModalTitle").textContent = "Thêm sản phẩm";
    productForm.reset();
    document.getElementById("prodId").value = "";
    document.getElementById("prodStatus").value = "active";
    document.getElementById("prodDesc").value = "";
    productModal.show();
  });
}

// Mở modal sửa sản phẩm và điền sẵn dữ liệu hiện có
window.editProduct = function (id) {
  const item = adminProducts.find(p => p.id === id);
  if (!item || !productModal) return;
  document.getElementById("productModalTitle").textContent = "Sửa sản phẩm #" + id;
  document.getElementById("prodId").value = item.id;
  document.getElementById("prodName").value = item.name;
  document.getElementById("prodType").value = item.type;
  document.getElementById("prodPrice").value = item.price;
  document.getElementById("prodImg").value = item.img;
  document.getElementById("prodStatus").value = item.status;
  document.getElementById("prodDesc").value = getDefaultProductDesc(item);
  productModal.show();
};

// Xoay vòng trạng thái sản phẩm: Đang bán -> Tạm ngưng -> Đã xóa
window.cycleProductStatus = function (id) {
  const item = adminProducts.find(p => p.id === id);
  if (!item) return;
  const order = ["active", "hidden", "deleted"];
  const nextIndex = (order.indexOf(item.status) + 1) % order.length;
  item.status = order[nextIndex];
  item.inStock = item.status === "active";
  saveAdminProducts();
  renderAdminProducts();
};

// Chuyển sản phẩm sang trạng thái "Đã xóa" (lưu trữ, chưa xóa hẳn khỏi danh sách)
window.softDeleteProduct = function (id) {
  const item = adminProducts.find(p => p.id === id);
  if (!item) return;
  item.status = "deleted";
  item.inStock = false;
  saveAdminProducts();
  renderAdminProducts();
};

// Xóa hoàn toàn sản phẩm khỏi danh sách và localStorage sau khi người dùng xác nhận
window.deleteProductPermanently = function (id) {
  const item = adminProducts.find(p => p.id === id);
  if (!item) return;

  const confirmed = confirm(
    `Bạn có chắc chắn muốn XÓA HOÀN TOÀN sản phẩm "${item.name}" (#${item.id}) không? Hành động này không thể hoàn tác!`
  );
  if (!confirmed) return;

  adminProducts = adminProducts.filter(p => p.id !== id);
  saveAdminProducts();
  renderAdminProducts();
};

// Lưu sản phẩm mới hoặc cập nhật sản phẩm đang sửa khi submit modal
if (productForm) {
  productForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("prodId").value;
    const statusVal = document.getElementById("prodStatus").value;
    const nameVal = document.getElementById("prodName").value.trim();
    const typeVal = document.getElementById("prodType").value;
    const rawDesc = document.getElementById("prodDesc").value.trim();

    const payload = {
      name: nameVal,
      type: typeVal,
      price: Number(document.getElementById("prodPrice").value) || 0,
      description: rawDesc || getDefaultProductDesc({ name: nameVal, type: typeVal }),
      img: document.getElementById("prodImg").value.trim(),
      status: statusVal,
      inStock: statusVal === "active"
    };

    if (idVal) {
      const idx = adminProducts.findIndex(p => p.id === Number(idVal));
      if (idx !== -1) {
        adminProducts[idx] = { id: Number(idVal), ...payload };
      }
    } else {
      const nextId = adminProducts.length > 0 ? Math.max(...adminProducts.map(p => p.id)) + 1 : 1;
      adminProducts.push({ id: nextId, ...payload });
    }

    saveAdminProducts();
    renderAdminProducts();
    if (productModal) productModal.hide();
  });
}

// Lọc lại bảng sản phẩm khi đổi trạng thái ở dropdown
if (prodStatusFilter) {
  prodStatusFilter.addEventListener("change", renderAdminProducts);
}

// Các phần tử DOM cho khu vực quản lý tài khoản
const adminAccountsBody = document.getElementById("adminAccountsBody");
const accountModalEl = document.getElementById("accountModal");
const accountModal = accountModalEl ? new bootstrap.Modal(accountModalEl) : null;
const accountForm = document.getElementById("accountForm");

// Vẽ bảng danh sách tài khoản trên trang Admin
function renderAdminAccounts() {
  if (!adminAccountsBody) return;
  adminAccountsBody.innerHTML = adminAccounts.map(acc => `
    <tr>
      <td class="fw-semibold">#${acc.id}</td>
      <td class="fw-medium">${acc.username}</td>
      <td>${acc.email}</td>
      <td><span class="badge ${acc.role === "Admin" ? "bg-dark" : "bg-secondary-subtle text-secondary"}">${acc.role}</span></td>
      <td>
        <button type="button" class="btn btn-sm ${acc.active ? "btn-success-subtle text-success" : "btn-danger-subtle text-danger"} border-0 fw-medium" onclick="toggleAccountStatus(${acc.id})">
          ${acc.active ? "Hoạt động" : "Bị khóa"}
        </button>
      </td>
      <td class="text-end">
        <button type="button" class="btn btn-outline-primary btn-sm" onclick="editAccount(${acc.id})" title="Sửa tài khoản">
          <i class="bi bi-pencil"></i>
        </button>
      </td>
    </tr>
  `).join("");
}

// Mở modal thêm tài khoản mới
const btnAddAccount = document.getElementById("btnAddAccount");
if (btnAddAccount && accountModal && accountForm) {
  btnAddAccount.addEventListener("click", () => {
    document.getElementById("accountModalTitle").textContent = "Thêm tài khoản";
    accountForm.reset();
    document.getElementById("accId").value = "";
    document.getElementById("accRole").value = "User";
    document.getElementById("accActive").value = "true";
    accountModal.show();
  });
}

// Mở modal sửa thông tin/vai trò/trạng thái của tài khoản
window.editAccount = function (id) {
  const acc = adminAccounts.find(a => a.id === id);
  if (!acc || !accountModal) return;
  document.getElementById("accountModalTitle").textContent = "Sửa tài khoản #" + id;
  document.getElementById("accId").value = acc.id;
  document.getElementById("accUsername").value = acc.username;
  document.getElementById("accEmail").value = acc.email;
  document.getElementById("accRole").value = acc.role;
  document.getElementById("accActive").value = String(acc.active);
  accountModal.show();
};

// Đảo trạng thái Hoạt động / Bị khóa của tài khoản
window.toggleAccountStatus = function (id) {
  const acc = adminAccounts.find(a => a.id === id);
  if (!acc) return;
  acc.active = !acc.active;
  saveAdminAccounts();
  renderAdminAccounts();
};

// Lưu tài khoản mới hoặc cập nhật tài khoản khi submit modal
if (accountForm) {
  accountForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("accId").value;
    const payload = {
      username: document.getElementById("accUsername").value.trim(),
      email: document.getElementById("accEmail").value.trim(),
      role: document.getElementById("accRole").value,
      active: document.getElementById("accActive").value === "true"
    };

    if (idVal) {
      const idx = adminAccounts.findIndex(a => a.id === Number(idVal));
      if (idx !== -1) {
        adminAccounts[idx] = { id: Number(idVal), ...payload };
      }
    } else {
      const nextId = adminAccounts.length > 0 ? Math.max(...adminAccounts.map(a => a.id)) + 1 : 1;
      adminAccounts.push({ id: nextId, ...payload, password: "123" });
    }

    saveAdminAccounts();
    renderAdminAccounts();
    if (accountModal) accountModal.hide();
  });
}
// Lấy tên đăng nhập / email của tài khoản đang đăng nhập để chặn tự xóa nhầm
function getCurrentSessionAccount() {
  const keys = ["currentUser", "teknoloj_current_admin"];
  for (const key of keys) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (data && (data.username || data.email)) return data;
    } catch (e) {}
  }
  return null;
}

// Lưu thay đổi tài khoản sang cả "teknoloj_admin_accounts" và "users" (có hỗ trợ lọc bỏ tài khoản đã xóa)
function saveAdminAccounts(removedAccount = null) {
  localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(adminAccounts));

  let usersList = readJsonArray("users");
  if (removedAccount) {
    const rUser = String(removedAccount.username || "").trim().toLowerCase();
    const rEmail = String(removedAccount.email || "").trim().toLowerCase();
    usersList = usersList.filter(
      (u) =>
        String(u.username || "").trim().toLowerCase() !== rUser &&
        (!rEmail || String(u.email || "").trim().toLowerCase() !== rEmail)
    );
  }

  adminAccounts.forEach((acc) => {
    const idx = usersList.findIndex(
      (u) =>
        String(u.username || "").trim().toLowerCase() === String(acc.username || "").trim().toLowerCase() ||
        String(u.email || "").trim().toLowerCase() === String(acc.email || "").trim().toLowerCase()
    );
    if (idx !== -1) {
      usersList[idx] = {
        ...usersList[idx],
        username: acc.username,
        email: acc.email,
        role: acc.role,
        active: acc.active
      };
    }
  });
  localStorage.setItem("users", JSON.stringify(usersList));
}

// Vẽ bảng danh sách tài khoản trên trang Admin
function renderAdminAccounts() {
  if (!adminAccountsBody) return;
  if (adminAccounts.length === 0) {
    adminAccountsBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Không có tài khoản nào.</td></tr>';
    return;
  }

  adminAccountsBody.innerHTML = adminAccounts.map(acc => `
    <tr>
      <td class="fw-semibold">#${acc.id}</td>
      <td class="fw-medium">${acc.username}</td>
      <td>${acc.email}</td>
      <td><span class="badge ${acc.role === "Admin" ? "bg-dark" : "bg-secondary-subtle text-secondary"}">${acc.role}</span></td>
      <td>
        <button type="button" class="btn btn-sm ${acc.active ? "btn-success-subtle text-success" : "btn-danger-subtle text-danger"} border-0 fw-medium" onclick="toggleAccountStatus(${acc.id})">
          ${acc.active ? "Hoạt động" : "Bị khóa"}
        </button>
      </td>
      <td class="text-end text-nowrap">
        <button type="button" class="btn btn-outline-primary btn-sm me-1" onclick="editAccount(${acc.id})" title="Sửa tài khoản">
          <i class="bi bi-pencil"></i>
        </button>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteAccountPermanently(${acc.id})" title="Xóa hoàn toàn tài khoản">
          <i class="bi bi-trash-fill"></i>
        </button>
      </td>
    </tr>
  `).join("");
}

// Xóa hoàn toàn tài khoản khỏi danh sách và localStorage sau khi xác nhận
window.deleteAccountPermanently = function (id) {
  const acc = adminAccounts.find(a => a.id === id);
  if (!acc) return;

  const session = getCurrentSessionAccount();
  const isSameAsCurrent = session && (
    (session.username && String(session.username).trim().toLowerCase() === String(acc.username || "").trim().toLowerCase()) ||
    (session.email && String(session.email).trim().toLowerCase() === String(acc.email || "").trim().toLowerCase())
  );
  if (isSameAsCurrent) {
    alert("Không thể xóa tài khoản đang đăng nhập!");
    return;
  }

  const isAdminAcc = String(acc.role || "").trim().toLowerCase() === "admin";
  const adminCount = adminAccounts.filter(a => String(a.role || "").trim().toLowerCase() === "admin").length;
  if (isAdminAcc && adminCount <= 1) {
    alert("Phải giữ lại ít nhất một tài khoản Admin trong hệ thống!");
    return;
  }

  const confirmed = confirm(
    `Bạn có chắc chắn muốn XÓA HOÀN TOÀN tài khoản "${acc.username}" (#${acc.id}) không? Hành động này không thể hoàn tác!`
  );
  if (!confirmed) return;

  adminAccounts = adminAccounts.filter(a => a.id !== id);
  saveAdminAccounts(acc);
  renderAdminAccounts();
};

// Hiển thị dữ liệu sản phẩm và tài khoản lần đầu khi mở trang Admin
renderAdminProducts();
renderAdminAccounts();