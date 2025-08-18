const projectsData = [
  {
    img: "../../images/Screenshot 2025-08-18 142824.png",
    tech: ["REACT", "NEXTJS", "TYPESCRIPT",],
    title: "Enigma-Recruitment",
    desc: "A website recruitment platform that connects skilled candidateswith top manufacturing companies in Thailand, aiming to streamline the hiring process and improve job matching.",
    live: "https://enigma-recruitment.com/",
    demo: "#"
  },
  {
    img: "../../images/Screenshot 2025-08-18 145556.png",
    tech: ["HTML", "CSS", "JAVASCRIPT"],
    title: "My Portfolio",
    desc: "Personal portfolio website",
    live: "https://garchomppy.github.io/Portfolio/",
    demo: "#"
  },
   {
    img: "../../images/z6919132636703_3be26604cb54669240c22ab08ccf74db.jpg",
    tech: ["HTML", "CSS", "JAVASCRIPT","JAVA"],
    title: "Dola Bakery",
    desc: "To create an attractive and user-friendly website for a local bakery to showcase products and allow customers to browse online.",
    live: "#",
    demo: "#"
  },
  {
    img: "../../images/z6919137782190_90662e4706875a24daf6f1c7a45fe6c8.jpg",
    tech: ["REACT", "CSS", "JAVASCRIPT","JAVA SPRING BOOT"],
    title: "HOCHO",
    desc: "An educational website for children (Grades 1-9) offering online courses and interactive learning tools, with parental supervision features.",
    live: "#",
    demo: "#"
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
          <a href="${p.live}" class="btn live">Live &lt;~&gt;</a>
          <a href="${p.demo}" class="btn demo">Cached &gt;=</a>
        </div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderProjects);
