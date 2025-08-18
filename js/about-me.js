const skillsData = [
  {
    title: "Languages",
    items: ["TypeScript", "C", "Java", "JavaScript","C++"]
  },
  {
    title: "Frameworks",
    items: ["React", "Next.js", "Java Spring Boot", "NodeJS","HTML","CSS"]
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "Figma", "VSCode"]
  },
  {
    title: "Databases",
    items: ["SQL Sever", "PostgreSQL"]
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
