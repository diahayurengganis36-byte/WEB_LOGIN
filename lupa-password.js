const resetForm = document.getElementById('resetForm');
const resetMsg = document.getElementById('reset-msg');

resetForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const newPassword = document.getElementById('newPassword').value;
  const confirmNewPassword = document.getElementById('confirmNewPassword').value;

  if (newPassword !== confirmNewPassword) {
    resetMsg.textContent = 'Kata sandi baru tidak cocok!';
    resetMsg.style.color = 'red';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];

  const idx = users.findIndex(u => u.email === email);

  if (idx === -1) {
    resetMsg.textContent = 'Email tidak ditemukan. Periksa kembali atau daftar akun baru.';
    resetMsg.style.color = 'red';
    return;
  }

  users[idx].password = newPassword;
  localStorage.setItem('users', JSON.stringify(users));

  resetMsg.textContent = 'Kata sandi berhasil diubah. Mengarahkan ke Login...';
  resetMsg.style.color = 'green';

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
});
