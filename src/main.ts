import {
  filterProjects,
  initializeNavigation,
  initializeProjectFilters,
  setProjectFilterButtons,
  type ProjectFilter,
} from "./app";
import { initialDeadlines, initialProjects } from "./data";
import { renderDeadlines, renderProjects } from "./render";
import { readLocalProjects, saveLocalProjects } from "./storage";
import { isCategory, validateProject, type ProjectFormValues } from "./validation";
import type { Project } from "./types";

function requiredElement<T extends HTMLElement>(
  parent: ParentNode,
  selector: string,
  description: string,
): T {
  const element = parent.querySelector<T>(selector);
  if (!element) throw new Error(`CampusFlow is missing ${description}.`);
  return element;
}

const projectGrid = document.querySelector<HTMLElement>("#projectGrid");
const deadlineList = document.querySelector<HTMLElement>("#deadlineList");
const activeProjectCount = document.querySelector<HTMLElement>("#activeProjectCount");
const projectForm = document.querySelector<HTMLFormElement>("#projectForm");

if (!projectGrid || !deadlineList || !activeProjectCount || !projectForm) {
  throw new Error("CampusFlow is missing a required dashboard container.");
}

const projectGridElement = projectGrid;
const deadlineListElement = deadlineList;
const activeProjectCountElement = activeProjectCount;

const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter-button");
const formFields = {
  title: requiredElement<HTMLInputElement>(projectForm, "#projectTitle", "the project title field"),
  description: requiredElement<HTMLTextAreaElement>(projectForm, "#projectDescription", "the project description field"),
  category: requiredElement<HTMLSelectElement>(projectForm, "#projectCategory", "the project category field"),
  dueDate: requiredElement<HTMLInputElement>(projectForm, "#projectDueDate", "the project due date field"),
  progress: requiredElement<HTMLInputElement>(projectForm, "#projectProgress", "the project progress field"),
};
const fieldErrors = {
  title: requiredElement<HTMLElement>(projectForm, "#titleError", "the title error message"),
  description: requiredElement<HTMLElement>(projectForm, "#descriptionError", "the description error message"),
  category: requiredElement<HTMLElement>(projectForm, "#categoryError", "the category error message"),
  dueDate: requiredElement<HTMLElement>(projectForm, "#dueDateError", "the due date error message"),
  progress: requiredElement<HTMLElement>(projectForm, "#progressError", "the progress error message"),
};
const formStatus = requiredElement<HTMLElement>(projectForm, "#projectFormStatus", "the project form status message");
const projectFormFields: (keyof ProjectFormValues)[] = [
  "title",
  "description",
  "category",
  "dueDate",
  "progress",
];
let selectedFilter: ProjectFilter = "all";
let localProjects = readLocalProjects();
let projects = [...initialProjects, ...localProjects];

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

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const values: ProjectFormValues = {
    title: formFields.title.value,
    description: formFields.description.value,
    category: formFields.category.value,
    dueDate: formFields.dueDate.value,
    progress: formFields.progress.value,
  };
  const errors = validateProject(values);

  projectFormFields.forEach((field) => {
    const message = errors[field] ?? "";
    fieldErrors[field].textContent = message;
    if (message) {
      formFields[field].setAttribute("aria-invalid", "true");
    } else {
      formFields[field].removeAttribute("aria-invalid");
    }
  });

  if (Object.keys(errors).length > 0 || !isCategory(values.category)) return;

  const progress = Number(values.progress);
  const newProject: Project = {
    id: crypto.randomUUID(),
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category,
    status: progress === 100 ? "done" : "active",
    dueDate: values.dueDate,
    progress,
  };

  localProjects = [...localProjects, newProject];
  projects = [...initialProjects, ...localProjects];
  selectedFilter = "all";
  setProjectFilterButtons(filterButtons, selectedFilter);
  drawProjects();
  projectForm.reset();
  projectFormFields.forEach((field) => {
    fieldErrors[field].textContent = "";
    formFields[field].removeAttribute("aria-invalid");
  });
  const saved = saveLocalProjects(localProjects);
  formStatus.textContent = saved
    ? "Project added and saved."
    : "Project added, but browser storage is unavailable.";
});

drawProjects();
renderDeadlines(initialDeadlines, deadlineListElement);
