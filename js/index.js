function loadComponent(id, path) {
  fetch(path)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;
    })
    .catch((err) => console.error(`Error loading ${path}:`, err));
}

// gọi load cho navbar & footer
document.addEventListener("DOMContentLoaded", () => {
  loadComponent("navbar", "/Portfolio/html/navbar.html");
  loadComponent("footer", "/Portfolio/html/footer.html");
  loadComponent("home", "/Portfolio/html/home/home.html");
});

function go(path) {
  // luôn tính từ gốc project Portfolio
  const base = window.location.origin + window.location.pathname.split('/Portfolio/')[0] + '/Portfolio/';
  window.location.href = base + path;
}