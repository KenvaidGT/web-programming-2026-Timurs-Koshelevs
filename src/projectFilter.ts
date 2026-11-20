import type { Project } from "./types";
import type { ProjectFilter } from "./project-filter";

export function filterProjects(projects: readonly Project[], filter: ProjectFilter): Project[] {
  if (filter === "all") return [...projects];
  return projects.filter((project) => project.status === filter);
}
