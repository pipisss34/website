// Cek tema sebelum halaman dirender sepenuhnya
(function() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');
  }
})();

function toggleDarkMode() {
  const html = document.documentElement;
  const btn = document.getElementById('darkModeBtn');
  
  html.classList.toggle('dark-mode');
  const isDark = html.classList.contains('dark-mode');
  
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  if(btn) btn.innerText = isDark ? '☀️' : '🌙';
}

// Sinkronkan ikon tombol saat pindah halaman
document.addEventListener("DOMContentLoaded", function() {
  const btn = document.getElementById('darkModeBtn');
  if (document.documentElement.classList.contains('dark-mode') && btn) {
    btn.innerText = '☀️';
  }
});
// Terapkan tema saat halaman mulai load
(function () {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark-mode");
  }
})();

// Fungsi saat tombol diklik
function toggleDarkMode() {
  const html = document.documentElement;
  const checkBox = document.getElementById("checkbox");

  if (!checkBox) return;

  if (checkBox.checked) {
    html.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
}

// Sinkronkan posisi tombol saat halaman dibuka
document.addEventListener("DOMContentLoaded", function () {
  const checkBox = document.getElementById("checkbox");
  const savedTheme = localStorage.getItem("theme");

  if (checkBox && savedTheme === "dark") {
    checkBox.checked = true;
  }
});