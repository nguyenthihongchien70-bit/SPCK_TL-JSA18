const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const userInput = document.getElementById("loginUser").value.trim();
  const passInput = document.getElementById("loginPass").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const matchedUser = users.find(
    (u) =>
      (u.username === userInput || u.email === userInput) &&
      u.password === passInput
  );

  if (!matchedUser) {
    alert("Sai tên đăng nhập/email hoặc mật khẩu!");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(matchedUser));
  alert("Đăng nhập thành công!");
  window.location.href = "Home.html";
});
