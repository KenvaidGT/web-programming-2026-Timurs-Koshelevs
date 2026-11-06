import type { Project } from "../types";
import { Link } from "react-router";
import { categoryBadge, progressColor, statusBadge, statusLabel } from "../projectStyles";

export interface ProjectCardProps {
  project: Project;
}

function formatShortDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return <article className="project-card rounded-[18px] border border-slate-200 bg-white p-[22px] transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_50px_rgba(34,45,78,.12)]" data-status={project.status}><div className="flex items-center justify-between gap-3"><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${categoryBadge[project.category]}`}>{project.category}</span><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${statusBadge[project.status]}`}>{statusLabel[project.status]}</span></div><h3 className="mb-2 mt-6 text-xl font-bold tracking-tight">{project.title}</h3><p className="min-h-[66px] text-[13px] text-slate-500">{project.description}</p><div className="my-[22px] mb-2 flex items-center justify-between gap-3 text-[10px] font-bold text-slate-500"><span>{project.status === "done" ? "Submitted" : "Due"} {formatShortDate(project.dueDate)}</span><span>{project.progress}% complete</span></div><progress className={`h-[7px] w-full overflow-hidden rounded-full bg-slate-200 ${progressColor[project.category]}`} value={project.progress} max={100} aria-label={`${project.title} progress`} /><Link className="mt-[18px] inline-block text-xs font-extrabold text-violet-600 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600" to={`/projects/${project.id}`}>{project.status === "done" ? "View submission →" : "Open project →"}</Link></article>;
}
