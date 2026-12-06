import type { LoadState, Project } from "../types";
import ProjectSection from "../components/ProjectSection";

export interface ProjectsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
}

export default function ProjectsPage({ projects, onRetry, onAdd }: ProjectsPageProps) {
  return <ProjectSection projects={projects} onRetry={onRetry} onAdd={onAdd} />;
}
