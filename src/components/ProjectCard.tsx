import type { Category, Project, ProjectStatus } from "../types";

export interface ProjectCardProps {
  project: Project;
}

const categoryColors: Record<Category, string> = {
  Frontend: "bg-violet-50 text-violet-700",
  API: "bg-blue-50 text-blue-700",
  JavaScript: "bg-emerald-50 text-emerald-700",
  Design: "bg-amber-50 text-amber-700",
};

const statusColors: Record<ProjectStatus, string> = {
  active: "bg-blue-50 text-blue-600",
  done: "bg-emerald-50 text-emerald-700",
};

const progressColors: Record<Category, string> = {
  Frontend: "progress-violet",
  API: "progress-blue",
  JavaScript: "progress-emerald",
  Design: "progress-amber",
};

function formatShortDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return <article className="project-card rounded-[18px] border border-slate-200 bg-white p-[22px] transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_50px_rgba(34,45,78,.12)]" data-status={project.status}><div className="flex items-center justify-between gap-3"><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${categoryColors[project.category]}`}>{project.category}</span><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${statusColors[project.status]}`}>{project.status === "done" ? "Done" : "Active"}</span></div><h3 className="mb-2 mt-6 text-xl font-bold tracking-tight">{project.title}</h3><p className="min-h-[66px] text-[13px] text-slate-500">{project.description}</p><div className="my-[22px] mb-2 flex items-center justify-between gap-3 text-[10px] font-bold text-slate-500"><span>{project.status === "done" ? "Submitted" : "Due"} {formatShortDate(project.dueDate)}</span><span>{project.progress}% complete</span></div><progress className={`h-[7px] w-full overflow-hidden rounded-full bg-slate-200 ${progressColors[project.category]}`} value={project.progress} max={100} aria-label={`${project.title} progress`} /><a className="mt-[18px] inline-block text-xs font-extrabold text-violet-600 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600" href="#projects">{project.status === "done" ? "View submission →" : "Open project →"}</a></article>;
}
