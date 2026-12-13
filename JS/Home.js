// Khóa dữ liệu sản phẩm do trang Admin quản lý trong localStorage
const ADMIN_PRODUCTS_KEY = "teknoloj_admin_products";

// Danh sách 4 sản phẩm mẫu dự phòng cho trang chủ khi localStorage chưa có dữ liệu
const defaultHomeProducts = [
  {
    id: 1,
    name: "ASUS ROG Strix G16 (2025)",
    price: 53990000,
    type: "Laptop",
    img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTXuUtTMRm2wifVO-Qx2KGTklro4PRyAFtgzZ40mgsZkVecGDpQK4PbBnsu5ndrkEP7sLm6aTOwe_vY8VyS4pjctBgmG6kk83feTPx1IyVv1SvJalqj5HqV8sDNJqMZzEzYAzUq0HQgIw&usqp=CAc",
    status: "active",
    inStock: true
  },
  {
    id: 2,
    name: "PC GAMING Core i5 10400F | RAM 8G | GTX 750Ti",
    price: 10970000,
    type: "PC Bộ",
    img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUR7_994dNxN4m9Dl-TOoajbS6KqfnsycY73UnKIMGw-NpDT6YgYkmhiC9eJzTFpbE2_P6_Q14nhztvYMK8oaA2vSOGEKyhChpxZBi9JUwwVaorEAXPLNhncRKHwYrskZe--8UQX5B&usqp=CAc",
    status: "active",
    inStock: true
  },
  {
    id: 3,
    name: "CPU Intel Core i9 14900K | 6.0GHz, 24 Cores",
    price: 14090000,
    type: "Linh kiện",
    img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHCTpKcpFxAxBdQULW0a6bs_MmI4tPTjTxLOQ6_O0j13YVWcLNplfIHTHsEI-7-Car54uX9gIUxTRArBsCIicX6Qj_Hrae-YkjS6pqZuPPGJIDEjAFIYzoE81-FxQsywpZzpHWvw&usqp=CAc",
    status: "active",
    inStock: true
  },
  {
    id: 6,
    name: "Bàn Phím Cơ Không Dây Akko 3068B Plus RGB",
    price: 1890000,
    type: "Phụ kiện",
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    status: "active",
    inStock: true
  }
];

// Lấy danh sách sản phẩm hiển thị ở trang chủ (ưu tiên dữ liệu Admin, lọc bỏ sản phẩm đã xóa)
function getHomeSourceList() {
  try {
    const adminList = JSON.parse(localStorage.getItem(ADMIN_PRODUCTS_KEY));
    if (Array.isArray(adminList) && adminList.length > 0) {
      return adminList.filter(item => item.status !== "deleted");
    }
  } catch (e) {}

  if (typeof products !== "undefined" && Array.isArray(products) && products.length > 0) {
    return products.filter(item => item.status !== "deleted");
  }

  return defaultHomeProducts;
}

// Lấy tối đa 4 sản phẩm nổi bật cho trang Home và lưu vào "ForUser"
const forUser = getHomeSourceList().slice(0, 4);
localStorage.setItem("ForUser", JSON.stringify(forUser));

const loadAll = document.getElementById("loadTable");

// Vẽ các card sản phẩm ra lưới #loadTable trên trang chủ
function renderForUserProducts() {
  if (!loadAll) return;
  loadAll.innerHTML = "";

  for (let i = 0; i < forUser.length; i++) {
    const item = forUser[i];
    const available = item.status !== "hidden" && item.inStock !== false;
    const badgeHtml = available
      ? '<span class="badge bg-success position-absolute top-0 start-0 m-3">Sẵn hàng</span>'
      : '<span class="badge bg-danger position-absolute top-0 start-0 m-3">Hết hàng</span>';

    const priceHtml = available && Number(item.price) > 0
      ? `<p class="text-primary fw-bold fs-5 mt-auto mb-3">${Number(item.price).toLocaleString("vi-VN")} đ</p>`
      : `<p class="text-muted fw-bold mt-auto mb-3">${Number(item.price) > 0 ? Number(item.price).toLocaleString("vi-VN") + " đ" : "Liên hệ"}</p>`;

    const btnHtml = available
      ? `<a href="Product.html?id=${item.id}" class="btn btn-primary btn-sm w-100 fw-medium">Xem chi tiết</a>`
      : `<button type="button" class="btn btn-outline-secondary btn-sm w-100" disabled>Tạm hết hàng</button>`;

    loadAll.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
        <div class="card h-100 shadow-sm border-0 product-card position-relative">
          ${badgeHtml}
          <div class="product-img-wrap">
            <img src="${item.img}" class="product-img" alt="${item.name}" />
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fs-6 fw-semibold product-title">${item.name}</h5>
            ${priceHtml}
            ${btnHtml}
          </div>
        </div>
      </div>
    `;
  }

  // Làm mới hiệu ứng cuộn AOS sau khi thêm thẻ động vào DOM
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
}

renderForUserProducts();