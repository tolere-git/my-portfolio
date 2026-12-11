import { projects } from "./projects-data.js";

const projectsGrid = document.querySelector("#projects-grid");

if (!projectsGrid) {
  throw new Error('Portfolio page is missing the "#projects-grid" element.');
}

// Build project cards with DOM nodes so project copy is always rendered as text.
const projectCards = projects.map((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";

  const topLine = document.createElement("div");
  topLine.className = "project-topline";

  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0");

  const projectLink = document.createElement("a");
  projectLink.className = "project-arrow";
  projectLink.href = project.url;
  projectLink.target = "_blank";
  projectLink.rel = "noreferrer";
  projectLink.setAttribute("aria-label", `Browse ${project.title} on GitHub`);
  projectLink.textContent = "↗";
  topLine.append(number, projectLink);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.className = "project-tags";
  tags.setAttribute("aria-label", "Technologies used");

  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = technology;
    tags.append(tag);
  });

  card.append(topLine, title, description, tags);
  return card;
});

projectsGrid.replaceChildren(...projectCards);

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
