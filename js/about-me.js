const skillsData = [
  {
    title: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "SQL"]
  },
  {
    title: "Frameworks",
    items: ["React", "Next.js", "Spring Boot", "Node.js", "HTML & CSS"]
  },
  {
    title: "Testing & QA",
    items: ["Playwright", "Selenium", "JUnit", "Vitest", "Postman"]
  },
  {
    title: "Tools & Databases",
    items: ["Git & GitHub", "Docker", "PostgreSQL", "MongoDB", "SQL Server"]
  }
];

function renderSkills() {
  const container = document.getElementById("skills");
  container.innerHTML = skillsData.map(block => `
    <div class="block">
      <div class="languages-wrapper">
        <div class="languages">${block.title}</div>
      </div>
      <div class="block-child"></div>
      <div class="frame-parent">
        ${block.items.map(item => `
          <div class="typescript">- ${item}</div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderSkills);
