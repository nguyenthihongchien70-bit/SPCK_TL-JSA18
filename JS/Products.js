// Danh sách sản phẩm mẫu của cửa hàng TeknoloJ
const products = [
  {
    id: 1,
    name: "Card Đồ Họa GeForce RTX-5090 32GB",
    price: 0,
    type: "Linh kiện",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxvDCs2RnzFjqy5MmLDBh-P9-45eIEhr_bfJ0qBtZlrw&s=10",
    inStock: false
  },
  {
    id: 2,
    name: "ASUS ROG Strix G16 (2025)",
    price: 53990000,
    type: "Laptop",
    img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTXuUtTMRm2wifVO-Qx2KGTklro4PRyAFtgzZ40mgsZkVecGDpQK4PbBnsu5ndrkEP7sLm6aTOwe_vY8VyS4pjctBgmG6kk83feTPx1IyVv1SvJalqj5HqV8sDNJqMZzEzYAzUq0HQgIw&usqp=CAc",
    inStock: true
  },
  {
    id: 3,
    name: "PC GAMING Core i5 10400F | RAM 8G | GTX 750Ti",
    price: 10970000,
    type: "PC Bộ",
    img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUR7_994dNxN4m9Dl-TOoajbS6KqfnsycY73UnKIMGw-NpDT6YgYkmhiC9eJzTFpbE2_P6_Q14nhztvYMK8oaA2vSOGEKyhChpxZBi9JUwwVaorEAXPLNhncRKHwYrskZe--8UQX5B&usqp=CAc",
    inStock: true
  },
  {
    id: 4,
    name: "CPU Intel Core i9 14900K | 6.0GHz, 24 Cores",
    price: 14090000,
    type: "Linh kiện",
    img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHCTpKcpFxAxBdQULW0a6bs_MmI4tPTjTxLOQ6_O0j13YVWcLNplfIHTHsEI-7-Car54uX9gIUxTRArBsCIicX6Qj_Hrae-YkjS6pqZuPPGJIDEjAFIYzoE81-FxQsywpZzpHWvw&usqp=CAc",
    inStock: true
  },
  {
    id: 5,
    name: 'Màn Hình Cong Samsung Odyssey G7 27" 240Hz',
    price: 12490000,
    type: "Màn hình",
    img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
    inStock: true
  },
  {
    id: 6,
    name: "Bàn Phím Cơ Không Dây Akko 3068B Plus RGB",
    price: 1890000,
    type: "Phụ kiện",
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    inStock: true
  },
  {
    id: 7,
    name: "Chuột Gaming Logitech G Pro X Superlight",
    price: 2990000,
    type: "Phụ kiện",
    img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80",
    inStock: true
  },
  {
    id: 8,
    name: 'Apple MacBook Pro 14" M3 Pro 18GB / 512GB',
    price: 48990000,
    type: "Laptop",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    inStock: true
  },
  {
    id: 9,
    name: 'Apple MacBook Pro 14" M3 Pro 18GB / 2TB',
    price: 68990000,
    type: "Laptop",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    inStock: false
  },
  {
    id:10,
    name: 'BLACK ASS NIGGER',
    price: 0,
    type: "Slave",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2wm-Uk9srl6fpXh5Zkf50pAMJvVESO97ZPTxZCCSP8Q&s=10",
    inStock: false
  },
  {
    id:11,
    name: 'White guy?',
    price: 50000000,
    type: "Americano People",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH0P3lMN0T6ctl7W6tAZTwYv53hVtKvZzyAHLifl_mbw&s=10",
    inStock: true
  },
  {
    id:12,
    name: 'I SHOW SPEED',
    price: 0,
    type: "Slave",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxFoN3ghCAmmQCP1EU6ejbVja5qEeXPFA3MOjTgabKjA&s=10",
    inStock: false,
  },
  {
    id:13,
    name: 'OPERATOR',
    price: 49000000,
    type: "Gun",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc3-FCr0Z5rDBXS6oOMfJ_bzXiSSclm9Pi4j_pyApjMQ&s=10",
    inStock: true,
  },
];

// Lưu mảng sản phẩm vào localStorage để các trang khác (như Product.html) có thể dùng chung
localStorage.setItem("products", JSON.stringify(products));

// Lấy các phần tử giao diện cần thao tác
const loadAll = document.getElementById("loadTable");
const categoryButtons = document.querySelectorAll("#Products .d-flex.gap-2 button");
const searchForm = document.querySelector("#Products").previousElementSibling.querySelector("form");
const searchInput = searchForm.querySelector('input[type="search"]');
const paginationList = document.querySelector("#Products .pagination");

// Cấu hình phân trang và trạng thái lọc hiện tại
const itemsPerPage = 8;
let currentPage = 1;
let selectedCategory = "Tất cả";
let searchKeyword = "";
let filteredProducts = [...products];

// Vẽ lại thanh phân trang dựa theo tổng số sản phẩm sau khi lọc
function renderPagination(totalItems) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  // Nút "Trước"
  let pageItems = `
    <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
      <a class="page-link" href="#" data-page="prev">Trước</a>
    </li>`;

  // Các nút số trang 1, 2, ...
  for (let p = 1; p <= totalPages; p++) {
    pageItems += `
      <li class="page-item ${p === currentPage ? "active" : ""}">
        <a class="page-link" href="#" data-page="${p}">${p}</a>
      </li>`;
  }

  // Nút "Sau"
  pageItems += `
    <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
      <a class="page-link" href="#" data-page="next">Sau</a>
    </li>`;

  paginationList.innerHTML = pageItems;
}

// Cắt đúng sản phẩm của trang hiện tại và đổ ra lưới Bootstrap
function renderPageProducts() {
  loadAll.innerHTML = "";

  // Nếu không có sản phẩm nào khớp điều kiện lọc thì báo trống
  if (filteredProducts.length === 0) {
    loadAll.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-muted mb-0">Không tìm thấy sản phẩm phù hợp.</p>
      </div>`;
    renderPagination(0);
    return;
  }

  // Tính vị trí bắt đầu và kết thúc cho trang hiện tại
  const start = (currentPage - 1) * itemsPerPage;
  const pageList = filteredProducts.slice(start, start + itemsPerPage);

  for (let i = 0; i < pageList.length; i++) {
    const item = pageList[i];

    // Định dạng giá tiền VNĐ hoặc báo "Hết hàng" nếu inStock là false
    const priceText = item.inStock
      ? `${item.price.toLocaleString("vi-VN")}đ`
      : "Hết hàng";

    loadAll.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="75">
        <div class="card h-100 shadow-sm border-0">
          <div class="ratio ratio-4x3 bg-white overflow-hidden">
            <img
              src="${item.img}"
              class="w-100 h-100 object-fit-contain p-2"
              alt="${item.name}" />
          </div>
          <div class="card-body d-flex flex-column">
            <span class="badge bg-primary-subtle text-primary align-self-start mb-2">${item.type}</span>
            <h2 class="card-title fs-6 fw-semibold">${item.name}</h2>
            <p class="${item.inStock ? "text-primary" : "text-danger"} fw-bold mt-auto mb-3">${priceText}</p>
            <a href="Product.html?id=${item.id}" class="btn btn-primary btn-sm w-100 ${item.inStock ? "" : "disabled"}">
              ${item.inStock ? "Xem chi tiết" : "Tạm hết hàng"}
            </a>
          </div>
        </div>
      </div>`;
  }

  // Cập nhật lại phân trang và làm mới hiệu ứng AOS cho các card mới vẽ
  renderPagination(filteredProducts.length);
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
}

// Lọc sản phẩm theo danh mục đang chọn + từ khóa tìm kiếm, rồi quay về trang 1
function applyFilters() {
  const keyword = searchKeyword.trim().toLowerCase();

  filteredProducts = products.filter(function (item) {
    const matchCategory =
      selectedCategory === "Tất cả" || item.type === selectedCategory;
    const matchKeyword =
      keyword === "" ||
      item.name.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword);

    return matchCategory && matchKeyword;
  });

  currentPage = 1;
  renderPageProducts();
}

// Gắn sự kiện click cho các nút lọc danh mục
for (let i = 0; i < categoryButtons.length; i++) {
  categoryButtons[i].addEventListener("click", function () {
    // Đặt lại tất cả nút về dạng viền xám
    for (let j = 0; j < categoryButtons.length; j++) {
      categoryButtons[j].classList.remove("btn-primary");
      categoryButtons[j].classList.add("btn-outline-secondary");
    }

    // Highlight nút danh mục vừa bấm
    this.classList.remove("btn-outline-secondary");
    this.classList.add("btn-primary");

    selectedCategory = this.textContent.trim();
    applyFilters();
  });
}

// Tìm kiếm ngay khi người dùng gõ vào ô tìm kiếm
searchInput.addEventListener("input", function () {
  searchKeyword = this.value;
  applyFilters();
});

// Chặn reload trang khi bấm nút "Tìm" hoặc nhấn Enter trong form
searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  searchKeyword = searchInput.value;
  applyFilters();
});

// Xử lý khi bấm chuyển trang trên thanh phân trang
paginationList.addEventListener("click", function (e) {
  const link = e.target.closest("a.page-link");
  if (!link) return;
  e.preventDefault();

  const parentLi = link.parentElement;
  if (parentLi.classList.contains("disabled") || parentLi.classList.contains("active")) {
    return;
  }

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const target = link.dataset.page;

  if (target === "prev" && currentPage > 1) {
    currentPage--;
  } else if (target === "next" && currentPage < totalPages) {
    currentPage++;
  } else if (!Number.isNaN(Number(target))) {
    currentPage = Number(target);
  }

  renderPageProducts();
  document.getElementById("Products").scrollIntoView({ behavior: "smooth" });
});

// Hiển thị danh sách sản phẩm lần đầu khi mở trang
applyFilters();