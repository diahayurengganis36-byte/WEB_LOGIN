const registerForm = document.getElementById("registerForm");
const registerMsg = document.getElementById("register-msg");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    registerMsg.textContent = "Kata sandi tidak cocok!";
    registerMsg.style.color = "red";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const emailExists = users.some((u) => u.email === email);

  if (emailExists) {
    registerMsg.textContent = "Email sudah digunakan!";
    registerMsg.style.color = "red";
    return;
  }

  users.push({ fullname, email, password });

  localStorage.setItem("users", JSON.stringify(users));

  registerMsg.textContent = "Akun berhasil dibuat! Mengarahkan...";
  registerMsg.style.color = "green";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});
