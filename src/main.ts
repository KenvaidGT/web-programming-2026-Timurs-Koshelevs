import { filterProjects, initializeNavigation, initializeProjectFilters, type ProjectFilter } from "./app";
import { initialDeadlines, initialProjects } from "./data";
import { renderDeadlines, renderProjects } from "./render";

const projectGrid = document.querySelector<HTMLElement>("#projectGrid");
const deadlineList = document.querySelector<HTMLElement>("#deadlineList");
const activeProjectCount = document.querySelector<HTMLElement>("#activeProjectCount");

if (!projectGrid || !deadlineList || !activeProjectCount) {
  throw new Error("CampusFlow is missing a required dashboard container.");
}

const projectGridElement = projectGrid;
const deadlineListElement = deadlineList;
const activeProjectCountElement = activeProjectCount;

const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter-button");
let selectedFilter: ProjectFilter = "all";
let projects = [...initialProjects];

function drawProjects(): void {
  renderProjects(filterProjects(projects, selectedFilter), projectGridElement);
  activeProjectCountElement.textContent = String(
    projects.filter((project) => project.status === "active").length,
  );
}

initializeNavigation();
initializeProjectFilters(filterButtons, (filter) => {
  selectedFilter = filter;
  drawProjects();
});

drawProjects();
renderDeadlines(initialDeadlines, deadlineListElement);
