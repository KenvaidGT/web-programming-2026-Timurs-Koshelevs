import { isCategory } from "./validation";
import type { Project } from "./types";

export const localProjectsKey = "campusflow.week02.localProjects";

function isProjectStatus(value: unknown): value is Project["status"] {
  return value === "active" || value === "done";
}

export function isProject(value: unknown): value is Project {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    !("id" in value) ||
    !("title" in value) ||
    !("description" in value) ||
    !("category" in value) ||
    !("status" in value) ||
    !("dueDate" in value) ||
    !("progress" in value)
  ) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.category === "string" &&
    isCategory(value.category) &&
    isProjectStatus(value.status) &&
    typeof value.dueDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.dueDate) &&
    typeof value.progress === "number" &&
    Number.isInteger(value.progress) &&
    value.progress >= 0 &&
    value.progress <= 100
  );
}

export function readLocalProjects(): Project[] {
  try {
    const raw = window.localStorage.getItem(localProjectsKey);
    if (raw === null) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const candidates: unknown[] = parsed;
    return candidates.every(isProject) ? candidates : [];
  } catch {
    return [];
  }
}

export function saveLocalProjects(projects: readonly Project[]): boolean {
  try {
    window.localStorage.setItem(localProjectsKey, JSON.stringify(projects));
    return true;
  } catch {
    return false;
  }
}
