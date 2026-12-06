import { fetchDeadlines, fetchProjects, fetchWeather } from "./api";
import {
  initializeNavigation, initializeProjectFilters,
  setProjectFilterButtons, type ProjectFilter,
} from "./app";
import { renderDeadlines, renderProjects, renderWeather } from "./render";
import { readLocalProjects, saveLocalProjects } from "./storage";
import { isCategory, validateProject, type ProjectFormValues } from "./validation";
import type { CurrentWeather, Deadline, LoadState, Project } from "./types";

function requiredElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`CampusFlow is missing ${selector}.`);
  return element;
}

const projectGrid = requiredElement<HTMLElement>("#projectGrid");
const deadlineList = requiredElement<HTMLElement>("#deadlineList");
const activeProjectCount = requiredElement<HTMLElement>("#activeProjectCount");
const weatherSummary = requiredElement<HTMLElement>("#weatherSummary");
const projectForm = requiredElement<HTMLFormElement>("#projectForm");
const submitButton = requiredElement<HTMLButtonElement>('#projectForm button[type="submit"]');
const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter-button");
const fields = {
  title: requiredElement<HTMLInputElement>("#projectTitle"),
  description: requiredElement<HTMLTextAreaElement>("#projectDescription"),
  category: requiredElement<HTMLSelectElement>("#projectCategory"),
  dueDate: requiredElement<HTMLInputElement>("#projectDueDate"),
  progress: requiredElement<HTMLInputElement>("#projectProgress"),
};
const errors = {
  title: requiredElement<HTMLElement>("#titleError"),
  description: requiredElement<HTMLElement>("#descriptionError"),
  category: requiredElement<HTMLElement>("#categoryError"),
  dueDate: requiredElement<HTMLElement>("#dueDateError"),
  progress: requiredElement<HTMLElement>("#progressError"),
};
const formStatus = requiredElement<HTMLElement>("#projectFormStatus");
const formFields: (keyof ProjectFormValues)[] = ["title", "description", "category", "dueDate", "progress"];

let selectedFilter: ProjectFilter = "all";
let localProjects = readLocalProjects();
let projectState: LoadState<Project[]> = { status: "loading" };
let deadlineState: LoadState<Deadline[]> = { status: "loading" };
let weatherState: LoadState<CurrentWeather> = { status: "loading" };

function messageFrom(error: unknown): string {
  return error instanceof Error ? error.message : "The request could not be completed.";
}

function drawProjects(): void {
  const combined: Project[] = projectState.status === "success"
    ? [...projectState.data, ...localProjects]
    : [];
  const displayState: LoadState<readonly Project[]> = projectState.status === "success"
    ? { status: "success", data: combined }
    : projectState;
  renderProjects(displayState, projectGrid, selectedFilter, loadProjects);
  activeProjectCount.textContent = projectState.status === "loading"
    ? "…"
    : projectState.status === "error"
      ? "–"
      : String(combined.filter((project) => project.status === "active").length);
  submitButton.disabled = projectState.status !== "success";
  submitButton.classList.toggle("opacity-50", submitButton.disabled);
  submitButton.classList.toggle("cursor-not-allowed", submitButton.disabled);
}

function drawDeadlines(): void {
  renderDeadlines(deadlineState, deadlineList, loadDeadlines);
}

function drawWeather(): void {
  renderWeather(weatherState, weatherSummary);
}

async function loadProjects(): Promise<void> {
  projectState = { status: "loading" };
  drawProjects();
  try {
    projectState = { status: "success", data: await fetchProjects() };
  } catch (error: unknown) {
    projectState = { status: "error", message: messageFrom(error) };
  }
  drawProjects();
}

async function loadDeadlines(): Promise<void> {
  deadlineState = { status: "loading" };
  drawDeadlines();
  try {
    deadlineState = { status: "success", data: await fetchDeadlines() };
  } catch (error: unknown) {
    deadlineState = { status: "error", message: messageFrom(error) };
  }
  drawDeadlines();
}

async function loadWeather(): Promise<void> {
  weatherState = { status: "loading" };
  drawWeather();
  try {
    weatherState = { status: "success", data: await fetchWeather() };
  } catch {
    weatherState = { status: "error", message: "Weather unavailable" };
  }
  drawWeather();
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
    title: fields.title.value,
    description: fields.description.value,
    category: fields.category.value,
    dueDate: fields.dueDate.value,
    progress: fields.progress.value,
  };
  const validation = validateProject(values);
  formFields.forEach((field) => {
    const message = validation[field] ?? "";
    errors[field].textContent = message;
    if (message) fields[field].setAttribute("aria-invalid", "true");
    else fields[field].removeAttribute("aria-invalid");
  });
  if (Object.keys(validation).length > 0 || !isCategory(values.category) || projectState.status !== "success") return;

  const progress = Number(values.progress);
  const project: Project = {
    id: crypto.randomUUID(), title: values.title.trim(), description: values.description.trim(),
    category: values.category, status: progress === 100 ? "done" : "active",
    dueDate: values.dueDate, progress,
  };
  localProjects = [...localProjects, project];
  selectedFilter = "all";
  setProjectFilterButtons(filterButtons, selectedFilter);
  drawProjects();
  projectForm.reset();
  formFields.forEach((field) => {
    errors[field].textContent = "";
    fields[field].removeAttribute("aria-invalid");
  });
  formStatus.textContent = saveLocalProjects(localProjects)
    ? "Project added and saved."
    : "Project added, but browser storage is unavailable.";
});

drawProjects();
drawDeadlines();
drawWeather();
void loadProjects();
void loadDeadlines();
void loadWeather();
