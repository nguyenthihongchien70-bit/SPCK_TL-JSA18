// Khóa lưu giỏ hàng trong localStorage
const CART_STORAGE_KEY = "teknoloj_cart";

// Đọc danh sách sản phẩm trong giỏ hàng từ localStorage
function getCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// Lưu lại giỏ hàng vào localStorage và cập nhật số lượng trên Navbar nếu có
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateNavbarCartBadge(cart);
}

// Cập nhật badge số lượng sản phẩm trên nút Giỏ hàng ở Navbar
function updateNavbarCartBadge(cart) {
  const badge = document.getElementById("navCartBadge");
  if (!badge) return;
  const totalQty = (cart || getCart()).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  badge.textContent = totalQty;
}

// Định dạng tiền VNĐ
function formatVnd(price) {
  const num = Number(price) || 0;
  return num > 0 ? num.toLocaleString("vi-VN") + " đ" : "Liên hệ";
}

// Thêm một sản phẩm vào giỏ hàng (dùng chung cho Product.js và các trang khác)
window.addToCart = function (item, qty) {
  if (!item || !item.id) return;
  const addQty = Math.max(1, Number(qty) || 1);
  const cart = getCart();
  const idx = cart.findIndex((c) => String(c.id) === String(item.id));

  if (idx !== -1) {
    cart[idx].qty = (Number(cart[idx].qty) || 0) + addQty;
  } else {
    cart.push({
      id: item.id,
      name: item.name || "Sản phẩm",
      type: item.type || "Linh kiện",
      price: Number(item.price) || 0,
      img: item.img || "",
      qty: addQty
    });
  }

  saveCart(cart);
};

// Vẽ bảng giỏ hàng và tính tổng tiền trên trang Cart.html
function renderCart() {
  const cartBody = document.getElementById("cartBody");
  const emptyCartBox = document.getElementById("emptyCartBox");
  const totalQtyEl = document.getElementById("cartTotalQty");
  const totalPriceEl = document.getElementById("cartTotalPrice");
  const btnCheckout = document.getElementById("btnCheckout");
  const btnClearCart = document.getElementById("btnClearCart");

  if (!cartBody) return;

  const cart = getCart();
  let totalQty = 0;
  let totalPrice = 0;

  if (cart.length === 0) {
    cartBody.innerHTML = "";
    if (emptyCartBox) emptyCartBox.classList.remove("d-none");
    if (totalQtyEl) totalQtyEl.textContent = "0";
    if (totalPriceEl) totalPriceEl.textContent = "0 đ";
    if (btnCheckout) btnCheckout.disabled = true;
    if (btnClearCart) btnClearCart.disabled = true;
    updateNavbarCartBadge(cart);
    return;
  }

  if (emptyCartBox) emptyCartBox.classList.add("d-none");
  if (btnCheckout) btnCheckout.disabled = false;
  if (btnClearCart) btnClearCart.disabled = false;

  cartBody.innerHTML = cart.map((item) => {
    const qty = Math.max(1, Number(item.qty) || 1);
    const price = Number(item.price) || 0;
    const subtotal = price * qty;
    totalQty += qty;
    totalPrice += subtotal;

    return `
      <tr>
        <td>
          <img src="${item.img}" alt="${item.name}" class="rounded border bg-white p-1" style="width: 56px; height: 56px; object-fit: contain;" />
        </td>
        <td>
          <a href="Product.html?id=${item.id}" class="text-decoration-none text-dark fw-semibold d-block">${item.name}</a>
          <span class="badge bg-primary-subtle text-primary">${item.type || "Sản phẩm"}</span>
        </td>
        <td class="fw-medium">${formatVnd(price)}</td>
        <td>
          <input type="number" class="form-control form-control-sm rounded-3" value="${qty}" min="1" max="99" onchange="updateCartQty(${item.id}, this.value)" />
        </td>
        <td class="fw-bold text-primary">${price > 0 ? subtotal.toLocaleString("vi-VN") + " đ" : "Liên hệ"}</td>
        <td class="text-end">
          <button type="button" class="btn btn-outline-danger btn-sm" onclick="removeFromCart(${item.id})" title="Xóa sản phẩm">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");

  if (totalQtyEl) totalQtyEl.textContent = String(totalQty);
  if (totalPriceEl) totalPriceEl.textContent = totalPrice.toLocaleString("vi-VN") + " đ";
  updateNavbarCartBadge(cart);
}

// Cập nhật số lượng của 1 sản phẩm trong giỏ
window.updateCartQty = function (id, newQty) {
  const qty = Math.max(1, Number(newQty) || 1);
  const cart = getCart();
  const idx = cart.findIndex((c) => String(c.id) === String(id));
  if (idx !== -1) {
    cart[idx].qty = qty;
    saveCart(cart);
    renderCart();
  }
};

// Xóa 1 sản phẩm khỏi giỏ hàng
window.removeFromCart = function (id) {
  const cart = getCart().filter((c) => String(c.id) !== String(id));
  saveCart(cart);
  renderCart();
};

// Xóa toàn bộ giỏ hàng có hộp thoại xác nhận
const btnClearCart = document.getElementById("btnClearCart");
if (btnClearCart) {
  btnClearCart.addEventListener("click", function () {
    const cart = getCart();
    if (cart.length === 0) return;
    if (!confirm("Bạn có chắc chắn muốn xóa toàn bộ sản phẩm trong giỏ hàng không?")) return;
    saveCart([]);
    renderCart();
  });
}

// Đặt hàng mô phỏng: lưu đơn vào localStorage ("teknoloj_orders") rồi làm trống giỏ
const btnCheckout = document.getElementById("btnCheckout");
if (btnCheckout) {
  btnCheckout.addEventListener("click", function () {
    const cart = getCart();
    if (cart.length === 0) return;

    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem("currentUser"));
    } catch (e) {}

    if (!currentUser || !currentUser.username) {
      localStorage.setItem("teknoloj_redirect_after_login", "Cart.html");
      window.location.href = "Login.html";
      return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
    const orders = JSON.parse(localStorage.getItem("teknoloj_orders")) || [];
    orders.push({
      id: Date.now(),
      username: currentUser.username,
      items: cart,
      totalPrice,
      createdAt: new Date().toLocaleString("vi-VN")
    });
    localStorage.setItem("teknoloj_orders", JSON.stringify(orders));

    saveCart([]);
    renderCart();
    alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại TeknoloJ.");
  });
}

renderCart();