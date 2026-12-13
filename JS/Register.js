const regForm = document.getElementById("regForm");

regForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("regUser").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPass").value;
  const confirmPassword = document.getElementById("regConfirm").value;

  if (password.length < 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const isExisted = users.some(
    (u) => u.username === username || u.email === email
  );
  if (isExisted) {
    alert("Tên người dùng hoặc Email đã tồn tại!");
    return;
  }

  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công! Đang chuyển sang trang đăng nhập...");
  window.location.href = "Login.html";
});
