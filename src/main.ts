import "./app.js";
import { initialDeadlines, initialProjects } from "./data";
import { renderDeadlines, renderProjects } from "./render";

const projectGrid = document.querySelector<HTMLElement>("#projectGrid");
const deadlineList = document.querySelector<HTMLElement>("#deadlineList");
const activeProjectCount = document.querySelector<HTMLElement>("#activeProjectCount");

if (!projectGrid || !deadlineList || !activeProjectCount) {
  throw new Error("CampusFlow is missing a required dashboard container.");
}

renderProjects(initialProjects, projectGrid);
renderDeadlines(initialDeadlines, deadlineList);
activeProjectCount.textContent = String(
  initialProjects.filter((project) => project.status === "active").length,
);
