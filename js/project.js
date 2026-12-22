function makeCardThumb(title, subtitle) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="400" viewBox="0 0 680 400">
    <rect width="680" height="400" fill="#1e1e1e"/>
    <rect x="24" y="24" width="632" height="352" rx="6" fill="#282c33" stroke="#abb2bf" stroke-opacity="0.35"/>
    <circle cx="48" cy="48" r="6" fill="#e06c75"/>
    <circle cx="68" cy="48" r="6" fill="#e5c07b"/>
    <circle cx="88" cy="48" r="6" fill="#98c379"/>
    <text x="48" y="185" fill="#c778dd" font-family="monospace" font-size="38" font-weight="700">${title}</text>
    <text x="48" y="228" fill="#abb2bf" font-family="monospace" font-size="18">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const imgPrefix = window.location.pathname.includes("/html/") ? "../../" : "./";

const projectsData = [
  {
    img: makeCardThumb("BrandHub", "Capstone · Microservices &amp; QA Automation"),
    tech: ["REACT", "TYPESCRIPT", "SPRING BOOT", "POSTGRESQL", "PLAYWRIGHT"],
    title: "BrandHub (Capstone Project)",
    desc: "Multi-channel marketing & publishing platform with 6-role RBAC, dual-approval workflows, OAuth 2.0, SePay VietQR webhook reconciliation, and 66 Playwright E2E + 651 JUnit/Vitest tests.",
    live: "https://brandhub.id.vn",
    github: "https://github.com/BrandHubOrganization"
  },
  {
    img: makeCardThumb("V-Try", "3D Virtual Fitting · MediaPipe &amp; CV"),
    tech: ["REACT", "NEXTJS", "TYPESCRIPT", "MEDIAPIPE"],
    title: "V-Try (AI Virtual Clothing Fitting)",
    desc: "Responsive 3D web interface integrating MediaPipe human pose & body shape estimation and customized computer vision models for virtual clothing fitting simulation.",
    live: "https://v-try-fe-khaki.vercel.app",
    github: "https://github.com/Garchomppy/V-Try-FE"
  },
  {
    img: makeCardThumb("Danatour", "Tour Booking · Spring Boot &amp; PostgreSQL"),
    tech: ["JAVA SPRING BOOT", "POSTGRESQL", "JWT / RBAC", "POSTMAN"],
    title: "Danatour",
    desc: "Tour booking and management system featuring Java Spring Boot RESTful APIs, JWT authentication, RBAC, Postman API validation, and PostgreSQL query optimization.",
    live: "https://danatour-fe.vercel.app",
    github: "https://github.com/Inno-DanaTour"
  },
  {
    img: imgPrefix + "images/Screenshot 2025-08-18 142824.png",
    tech: ["REACT", "NEXTJS", "TYPESCRIPT", "POSTGRESQL"],
    title: "Enigma-Recruitment",
    desc: "A recruitment platform connecting skilled candidates with manufacturing companies in Thailand, with job posting management, candidate matching filters, and application tracking.",
    live: "https://enigma-recruitment.com/",
    github: "https://github.com/Garchomppy/enigma-recruitment"
  },
  {
    img: imgPrefix + "images/z6919137782190_90662e4706875a24daf6f1c7a45fe6c8.jpg",
    tech: ["REACT", "CSS", "JAVASCRIPT", "JAVA SPRING BOOT"],
    title: "HOCHO",
    desc: "An educational website for children (Grades 1–9) offering online courses and interactive learning tools with parental supervision features.",
    live: "https://hocho-1.vercel.app/",
    github: "https://github.com/Garchomppy/HOCHO1"
  }
];

function renderProjects() {
  const container = document.getElementById("projects");
  container.innerHTML = projectsData.map(p => `
    <div class="project">
      <img class="project-img" alt="${p.title}" src="${p.img}">
      <div class="tech-list">
        ${p.tech.map(t => `<div class="tech">${t}</div>`).join("")}
      </div>
      <div class="info">
        <div class="title">${p.title}</div>
        <div class="desc">${p.desc}</div>
        <div class="actions">
          <a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn live">Live &lt;~&gt;</a>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn demo">GitHub &gt;=</a>
        </div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderProjects);
