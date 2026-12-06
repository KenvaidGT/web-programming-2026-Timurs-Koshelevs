import { useState } from "react";
import type { LoadState, Project } from "../types";
import ProjectFilters from "./ProjectFilters";
import ProjectList from "./ProjectList";
import SectionHeading from "./SectionHeading";

export interface ProjectSectionProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

export default function ProjectSection({ projects, onRetry }: ProjectSectionProps) {
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  return <section className="mx-auto w-[min(100%-2.5rem,1180px)] py-[34px] pb-4" id="projects"><SectionHeading eyebrow="PROJECTS" title="Current work"><ProjectFilters current={filter} onChange={setFilter} /></SectionHeading><div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3"><ProjectList state={projects} filter={filter} onRetry={onRetry} /></div></section>;
}
