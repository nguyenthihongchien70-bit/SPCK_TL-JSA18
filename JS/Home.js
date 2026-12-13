const forUser = [
    {
        id: 1,
        name: "ASUS ROG Strix G16 (2025)",
        price: 53990000,
        type: "Laptop",
        img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTXuUtTMRm2wifVO-Qx2KGTklro4PRyAFtgzZ40mgsZkVecGDpQK4PbBnsu5ndrkEP7sLm6aTOwe_vY8VyS4pjctBgmG6kk83feTPx1IyVv1SvJalqj5HqV8sDNJqMZzEzYAzUq0HQgIw&usqp=CAc",
        inStock: true
    },
    {
        id: 2,
        name: "PC GAMING Core i5 10400F | RAM 8G | GTX 750Ti",
        price: 10970000,
        type: "PC Bộ",
        img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUR7_994dNxN4m9Dl-TOoajbS6KqfnsycY73UnKIMGw-NpDT6YgYkmhiC9eJzTFpbE2_P6_Q14nhztvYMK8oaA2vSOGEKyhChpxZBi9JUwwVaorEAXPLNhncRKHwYrskZe--8UQX5B&usqp=CAc",
        inStock: true
    },
    {
        id: 3,
        name: "CPU Intel Core i9 14900K | 6.0GHz, 24 Cores",
        price: 14090000,
        type: "Linh kiện",
        img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHCTpKcpFxAxBdQULW0a6bs_MmI4tPTjTxLOQ6_O0j13YVWcLNplfIHTHsEI-7-Car54uX9gIUxTRArBsCIicX6Qj_Hrae-YkjS6pqZuPPGJIDEjAFIYzoE81-FxQsywpZzpHWvw&usqp=CAc",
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

];

localStorage.setItem("ForUser", JSON.stringify(forUser));
const loadAll = document.getElementById("loadTable");

function renderForUserProducts() {
    if (!loadAll) return;
    loadAll.innerHTML = "";

    for (let i = 0; i < forUser.length; i++) {
        loadAll.innerHTML += `
            <div class="col-12 col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
                <div class="card h-100 shadow-sm border-0 product-card position-relative">
                    <span class="badge bg-success position-absolute top-0 start-0 m-3">Sẵn hàng</span>
                    <div class="product-img-wrap">
                        <img src="${forUser[i].img}" class="product-img" alt="${forUser[i].name}" />
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fs-6 fw-semibold product-title">${forUser[i].name}</h5>
                        <p class="text-primary fw-bold fs-5 mt-auto mb-3">${forUser[i].price.toLocaleString("vi-VN")} đ</p>
                        <a href="Product.html" class="btn btn-primary btn-sm w-100 fw-medium">Xem chi tiết</a>
                    </div>
                </div>
            </div>
        `;
    }
}

renderForUserProducts();