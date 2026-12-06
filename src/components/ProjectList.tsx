import type { ProjectFilter } from "../project-filter";
import type { LoadState, Project } from "../types";
import ProjectCard from "./ProjectCard";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox";
import { filterProjects } from "../projectFilter";

export interface ProjectListProps {
  state: LoadState<Project[]>;
  filter: ProjectFilter;
  onRetry: () => void;
}

export default function ProjectList({ state, filter, onRetry }: ProjectListProps) {
  if (state.status === "loading") return <LoadingBox text="Loading projects…" />;
  if (state.status === "error") return <ErrorBox message={state.message} onRetry={onRetry} />;
  const visible = filterProjects(state.data, filter);
  if (visible.length === 0) return <EmptyBox title={state.data.length === 0 ? "No projects available." : "No projects match this filter."} text="Projects will appear here when available." />;
  return <>{visible.map((project) => <ProjectCard key={project.id} project={project} />)}</>;
}
