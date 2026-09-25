import type { Project, ProjectStatus } from "./types";

export type ProjectFilter = ProjectStatus | "all";

function isProjectFilter(value: string | undefined): value is ProjectFilter {
  return value === "all" || value === "active" || value === "done";
}

export function filterProjects(
  projects: readonly Project[],
  filter: ProjectFilter,
): Project[] {
  return projects.filter((project) => filter === "all" || project.status === filter);
}

export function initializeNavigation(): void {
  const menuButton = document.querySelector<HTMLButtonElement>("#menuButton");
  const mainNav = document.querySelector<HTMLElement>("#mainNav");

  if (!menuButton || !mainNav) {
    throw new Error("CampusFlow is missing its mobile navigation controls.");
  }

  menuButton.addEventListener("click", () => {
    const isHidden = mainNav.classList.toggle("hidden");
    menuButton.setAttribute("aria-expanded", String(!isHidden));
  });

  mainNav.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.add("hidden");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

export function initializeProjectFilters(
  buttons: NodeListOf<HTMLButtonElement>,
  onSelect: (filter: ProjectFilter) => void,
): void {
  if (buttons.length === 0) {
    throw new Error("CampusFlow is missing its project filter buttons.");
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      if (!isProjectFilter(filter)) return;

      setProjectFilterButtons(buttons, filter);
      onSelect(filter);
    });
  });
}

export function setProjectFilterButtons(
  buttons: NodeListOf<HTMLButtonElement>,
  filter: ProjectFilter,
): void {
  buttons.forEach((button) => {
    const isSelected = button.dataset.filter === filter;
    button.setAttribute("aria-pressed", String(isSelected));
    button.classList.toggle("bg-slate-100", isSelected);
    button.classList.toggle("text-slate-900", isSelected);
    button.classList.toggle("text-slate-500", !isSelected);
  });
}
