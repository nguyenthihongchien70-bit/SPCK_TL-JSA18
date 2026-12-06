// Lấy form liên hệ (form nằm trong thẻ <main>) và các ô nhập liệu
const contactForm = document.querySelector("main form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Lấy thanh tìm kiếm trên navbar để chuyển từ khóa sang trang Products.html
const navSearchForm = document.querySelector("nav form");
const navSearchInput = navSearchForm ? navSearchForm.querySelector('input[type="search"]') : null;

// Tự động điền tên và email nếu người dùng đã đăng nhập trong localStorage
const savedUser = JSON.parse(localStorage.getItem("currentUser"));
if (savedUser) {
  if (nameInput && !nameInput.value && savedUser.username) {
    nameInput.value = savedUser.username;
  }
  if (emailInput && !emailInput.value && savedUser.email) {
    emailInput.value = savedUser.email;
  }
}

// Xử lý khi người dùng bấm "Gửi tin nhắn"
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    // Ngăn trình duyệt tải lại trang mặc định khi gửi form
    e.preventDefault();

    // Lấy dữ liệu và xóa khoảng trắng thừa ở hai đầu
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Kiểm tra dữ liệu hợp lệ trước khi lưu
    if (name.length < 2) {
      alert("Vui lòng nhập họ và tên hợp lệ (ít nhất 2 ký tự)!");
      nameInput.focus();
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Vui lòng nhập địa chỉ email hợp lệ!");
      emailInput.focus();
      return;
    }

    if (message.length < 5) {
      alert("Vui lòng nhập nội dung cần hỗ trợ (ít nhất 5 ký tự)!");
      messageInput.focus();
      return;
    }

    // Đọc danh sách tin nhắn cũ từ localStorage (nếu chưa có thì tạo mảng rỗng)
    const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    // Tạo bản ghi tin nhắn mới kèm thời gian gửi
    const newMessage = {
      id: Date.now(),
      name: name,
      email: email,
      message: message,
      sentAt: new Date().toLocaleString("vi-VN")
    };

    // Lưu tin nhắn vào mảng và ghi lại vào localStorage
    messages.push(newMessage);
    localStorage.setItem("contactMessages", JSON.stringify(messages));

    // Thông báo thành công và xóa nội dung đã nhập
    alert("Gửi tin nhắn thành công! TeknoloJ sẽ phản hồi sớm nhất.");
    contactForm.reset();
  });
}

// Chuyển từ khóa từ ô tìm kiếm trên navbar sang Products.html qua query string
if (navSearchForm && navSearchInput) {
  navSearchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const keyword = navSearchInput.value.trim();

    if (keyword === "") {
      window.location.href = "Products.html";
      return;
    }

    window.location.href = `Products.html?search=${encodeURIComponent(keyword)}`;
  });
}