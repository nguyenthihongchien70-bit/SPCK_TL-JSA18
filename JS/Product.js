// Kiểm tra người dùng đã đăng nhập hay chưa thông qua localStorage
function isLoggedInUser() {
  try {
    const current = JSON.parse(localStorage.getItem("currentUser"));
    if (current && current.username) return true;
    const admin = JSON.parse(localStorage.getItem("teknoloj_current_admin"));
    if (admin && admin.username) return true;
    return false;
  } catch (e) {
    return false;
  }
}

// Thêm sản phẩm vào giỏ hàng ("teknoloj_cart")
function addItemToCart(item, qty) {
  const CART_KEY = "teknoloj_cart";
  let cart = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY));
    if (Array.isArray(parsed)) cart = parsed;
  } catch (e) {}

  const addQty = Math.max(1, Number(qty) || 1);
  const idx = cart.findIndex((c) => String(c.id) === String(item.id));
  if (idx !== -1) {
    cart[idx].qty = (Number(cart[idx].qty) || 0) + addQty;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      type: item.type || "Sản phẩm",
      price: Number(item.price) || 0,
      img: item.img || "",
      qty: addQty
    });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  const badge = document.getElementById("navCartBadge");
  if (badge) {
    badge.textContent = cart.reduce((sum, c) => sum + (Number(c.qty) || 0), 0);
  }
}

// Gom danh sách sản phẩm từ các nguồn trong localStorage (bỏ sản phẩm đã xóa)
function getAllStoreProducts() {
  const keys = ["teknoloj_admin_products", "products", "ForUser"];
  const collected = [];

  keys.forEach((key) => {
    try {
      const list = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(list)) {
        list.forEach((item) => {
          if (item && item.status !== "deleted") {
            collected.push(item);
          }
        });
      }
    } catch (e) {}
  });

  return collected;
}

// Tạo mô tả mặc định nếu sản phẩm chưa có mô tả tùy chỉnh riêng
function buildDefaultDescription(item) {
  if (item && typeof item.description === "string" && item.description.trim() !== "") {
    return item.description.trim();
  }
  const name = item && item.name ? item.name : "Sản phẩm";
  const type = item && item.type ? item.type : "thiết bị công nghệ";
  return `${name} thuộc nhóm ${type} chính hãng tại TeknoloJ, phù hợp cho nhu cầu học tập, làm việc và giải trí, đi kèm chế độ bảo hành minh bạch.`;
}

// Tìm sản phẩm theo tham số ?id= trên URL; nếu không thấy thì lấy sản phẩm đầu tiên
function findSelectedProduct() {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  const all = getAllStoreProducts();

  if (idParam) {
    const found = all.find((p) => String(p.id) === String(idParam));
    if (found) return found;
  }

  return all[0] || {
    id: 1,
    name: "Sản phẩm TeknoloJ",
    type: "Linh kiện",
    price: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxvDCs2RnzFjqy5MmLDBh-P9-45eIEhr_bfJ0qBtZlrw&s=10",
    description: "Sản phẩm chính hãng tại TeknoloJ với chất lượng ổn định và hỗ trợ kỹ thuật tận tâm.",
    status: "active",
    inStock: true
  };
}

// Đổ dữ liệu chi tiết sản phẩm lên giao diện Product.html
function renderProductDetail() {
  const item = findSelectedProduct();
  const available = item.status !== "hidden" && item.inStock !== false;

  document.title = item.name + " - TeknoloJ";
  const breadcrumbName = document.getElementById("breadcrumbName");
  const detailImg = document.getElementById("detailImg");
  const detailType = document.getElementById("detailType");
  const detailName = document.getElementById("detailName");
  const detailStockBadge = document.getElementById("detailStockBadge");
  const detailPrice = document.getElementById("detailPrice");
  const detailDescription = document.getElementById("detailDescription");
  const btnBuyNow = document.getElementById("btnBuyNow");

  if (breadcrumbName) breadcrumbName.textContent = item.name;
  if (detailImg) {
    detailImg.src = item.img;
    detailImg.alt = item.name;
  }
  if (detailType) detailType.textContent = item.type || "Sản phẩm";
  if (detailName) detailName.textContent = item.name;
  if (detailDescription) detailDescription.textContent = buildDefaultDescription(item);

  if (detailStockBadge) {
    detailStockBadge.innerHTML = available
      ? '<span class="badge bg-success-subtle text-success">Còn hàng</span>'
      : '<span class="badge bg-danger-subtle text-danger">Hết hàng</span>';
  }

  if (detailPrice) {
    detailPrice.textContent = Number(item.price) > 0
      ? Number(item.price).toLocaleString("vi-VN") + " đ"
      : "Liên hệ";
  }

  if (btnBuyNow) {
    if (!available) {
      btnBuyNow.disabled = true;
      btnBuyNow.textContent = "Tạm hết hàng";
    } else {
      btnBuyNow.innerHTML = '<i class="bi bi-cart-plus me-1"></i>Thêm vào giỏ hàng';
      btnBuyNow.addEventListener("click", function () {
        const qtyInput = document.getElementById("detailQty");
        const qty = Math.max(1, Number(qtyInput ? qtyInput.value : 1) || 1);
        addItemToCart(item, qty);
        if (confirm(`Đã thêm ${qty} x "${item.name}" vào giỏ hàng! Bạn có muốn chuyển sang trang Giỏ hàng ngay không?`)) {
          window.location.href = "Cart.html";
        }
      });
    }
  }
}

// Chặn xem chi tiết nếu chưa đăng nhập, lưu trang đích rồi chuyển sang Login.html
window.guardProductDetailLink = function (event, anchorEl) {
  if (!isLoggedInUser()) {
    if (event) event.preventDefault();
    const targetUrl = anchorEl ? anchorEl.getAttribute("href") : "Product.html";
    localStorage.setItem("teknoloj_redirect_after_login", targetUrl);
    window.location.href = "Login.html";
    return false;
  }
  return true;
};

function bindDetailLinksGuard() {
  const links = document.querySelectorAll('a[href^="Product.html"]');
  links.forEach((a) => {
    a.addEventListener("click", function (e) {
      guardProductDetailLink(e, a);
    });
  });
}

function setupProductDetailPage() {
  const isProductPage = window.location.pathname.toLowerCase().endsWith("product.html");
  if (isProductPage) {
    if (!isLoggedInUser()) {
      localStorage.setItem("teknoloj_redirect_after_login", window.location.href);
      window.location.href = "Login.html";
      return;
    }
    renderProductDetail();
  }
  bindDetailLinksGuard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupProductDetailPage);
} else {
  setupProductDetailPage();
}