import { isProject } from "./guards";
import type { Project } from "./types";

export const localProjectsKey = "campusflow.week03.localProjects";

export function readLocalProjects(): Project[] {
  try {
    const raw = window.localStorage.getItem(localProjectsKey);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every(isProject) ? parsed : [];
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
