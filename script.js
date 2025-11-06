const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("error-msg");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    alert(`Login berhasil! Selamat datang, ${user.fullname}.`);
    window.location.href = "halaman.html";
  } else {
    errorMsg.textContent = "Email atau kata sandi salah!";
  }
});
