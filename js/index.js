function getBase() {
  const path = window.location.pathname;
  if (path.includes("/Portfolio/")) {
    return window.location.origin + path.split("/Portfolio/")[0] + "/Portfolio/";
  }
  return path.includes("/html/") ? "../../" : "./";
}

const NAVBAR_HTML = `
  <div class="header">
    <a class="logo-parent" onclick="go('index.html')" style="cursor:pointer;">
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#fafafa">
        <path d="m384-336 56-57-87-87 87-87-56-57-144 144 144 144Zm192 0 144-144-144-144-56 57 87 87-87 87 56 57ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/>
      </svg>
      <b class="elias">Garchomppy</b>
    </a>
    <div class="header-link-parent">
      <a class="header-link" onclick="go('index.html')" style="cursor:pointer;"><div class="div">#</div><div class="home">home</div></a>
      <a class="header-link" onclick="go('html/project/project.html')" style="cursor:pointer;"><div class="elias">#</div><div class="home1">projects</div></a>
      <a class="header-link" onclick="go('html/about-me/aboutMe.html')" style="cursor:pointer;"><div class="elias">#</div><div class="home1">about-me</div></a>
      <a class="header-link" onclick="go('html/cv/cv.html')" style="cursor:pointer;"><div class="elias">#</div><div class="home1">cv</div></a>
      <a class="header-link" onclick="go('html/contact-us/contactUs.html')" style="cursor:pointer;"><div class="elias">#</div><div class="home1">contacts</div></a>
    </div>
  </div>
`;

const FOOTER_HTML = `
  <div class="footer">
    <div class="frame-container">
      <div class="frame-div">
        <div class="logo-parent">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#fafafa">
            <path d="m384-336 56-57-87-87 87-87-56-57-144 144 144 144Zm192 0 144-144-144-144-56 57 87 87-87 87 56 57ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/>
          </svg>
          <div class="elias">Garchomppy</div>
        </div>
        <a class="eliaselias-devml" href="mailto:nguyenchonphuoc1201@gmail.com">nguyenchonphuoc1201@gmail.com</a>
      </div>
      <div class="web-designer-and">Frontend &amp; Full-Stack Developer · QA Automation</div>
    </div>
    <div class="media-parent">
      <div class="elias">Media</div>
      <div class="github-parent" style="display:flex; gap:14px; align-items:center;">
        <a href="https://github.com/Garchomppy" target="_blank" rel="noopener noreferrer" style="color:#abb2bf; text-decoration:none;">GitHub</a>
        <a href="https://www.linkedin.com/in/nguy%E1%BB%85n-ch%C6%A1n-ph%C6%B0%E1%BB%9Bc-27bb83211/" target="_blank" rel="noopener noreferrer" style="color:#abb2bf; text-decoration:none;">LinkedIn</a>
        <a href="https://www.instagram.com/ncp1215/" target="_blank" rel="noopener noreferrer" style="color:#abb2bf; text-decoration:none;">Instagram</a>
      </div>
    </div>
  </div>
`;

function loadComponent(id, path, fallbackHtml) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.location.protocol === "file:") {
    el.innerHTML = fallbackHtml;
    return;
  }
  fetch(getBase() + path)
    .then((res) => {
      if (!res.ok) throw new Error(res.statusText);
      return res.text();
    })
    .then((html) => {
      el.innerHTML = html;
    })
    .catch(() => {
      el.innerHTML = fallbackHtml;
    });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("navbar", "html/navbar.html", NAVBAR_HTML);
  loadComponent("footer", "html/footer.html", FOOTER_HTML);
});

function go(path) {
  window.location.href = getBase() + path;
}
