import { useSearchParams } from "react-router";
import type { ProjectFilter } from "../project-filter";
import type { LoadState, Project } from "../types";
import AddProjectForm from "./AddProjectForm";
import ProjectFilters from "./ProjectFilters";
import ProjectList from "./ProjectList";
import SectionHeading from "./SectionHeading";

export interface ProjectSectionProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
}

export default function ProjectSection({ projects, onRetry, onAdd }: ProjectSectionProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedFilter = searchParams.get("status");
  const filter: ProjectFilter = requestedFilter === "active" || requestedFilter === "done" ? requestedFilter : "all";
  function setFilter(nextFilter: ProjectFilter): void {
    const nextParams = new URLSearchParams(searchParams);
    if (nextFilter === "all") nextParams.delete("status");
    else nextParams.set("status", nextFilter);
    setSearchParams(nextParams);
  }
  function handleAdd(project: Project): void {
    onAdd(project);
    setFilter("all");
  }
  return <section className="mx-auto w-[min(100%-2.5rem,1180px)] py-[34px] pb-4" id="projects"><SectionHeading eyebrow="PROJECTS" title="Current work"><ProjectFilters current={filter} onChange={setFilter} /></SectionHeading><div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3"><ProjectList state={projects} filter={filter} onRetry={onRetry} /></div><AddProjectForm disabled={projects.status !== "success"} onAdd={handleAdd} /></section>;
}
