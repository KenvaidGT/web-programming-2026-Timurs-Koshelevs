import { Link, useParams } from "react-router";
import type { LoadState, Project } from "../types";
import { daysUntil, formatDate } from "../format";
import { categoryBadge, progressColor, statusBadge, statusLabel } from "../projectStyles";
import { EmptyBox, ErrorBox, LoadingBox } from "../components/StateBox";
import { renderRichText } from "../richText";

export interface ProjectDetailsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

export default function ProjectDetailsPage({ projects, onRetry }: ProjectDetailsPageProps) {
  const { projectId } = useParams();
  let content;
  if (projects.status === "loading") {
    content = <LoadingBox text="Loading project…" />;
  } else if (projects.status === "error") {
    content = <ErrorBox message={projects.message} onRetry={onRetry} />;
  } else {
    const project = projects.data.find((item) => item.id === projectId);
    if (!project) {
      content = <EmptyBox title="Project not found" text={`No project exists with id “${projectId ?? "(missing id)"}”.`} />;
    } else {
      const remainingDays = daysUntil(project.dueDate);
      const deadlineText = project.status === "done"
        ? `Submitted ${formatDate(project.dueDate)}`
        : remainingDays < 0
          ? `Overdue since ${formatDate(project.dueDate)}`
          : remainingDays === 0
            ? `Due ${formatDate(project.dueDate)} — today`
            : `Due ${formatDate(project.dueDate)} — in ${remainingDays} days`;
      content = <article className="rounded-[22px] border border-slate-200 bg-white p-7 shadow-sm"><title>{`${project.title} · CampusFlow`}</title><div className="flex flex-wrap items-center justify-between gap-3"><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${categoryBadge[project.category]}`}>{project.category}</span><span className={`inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${statusBadge[project.status]}`}>{statusLabel[project.status]}</span></div><h1 className="mb-3 mt-6 text-3xl font-bold tracking-tight">{project.title}</h1><p className="max-w-3xl whitespace-pre-line text-base leading-relaxed text-slate-600">{renderRichText(project.description)}</p><p className="mt-8 text-sm font-bold text-slate-600">{deadlineText}</p><div className="mt-2 flex items-center justify-between gap-4 text-xs font-bold text-slate-500"><span>Progress</span><span>{project.progress}%</span></div><progress className={`mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 ${progressColor[project.category]}`} value={project.progress} max={100} aria-label={`${project.title} progress`} /></article>;
    }
  }
  return <section className="mx-auto w-[min(100%-2.5rem,900px)] py-10 pb-16"><Link className="mb-6 inline-flex rounded-lg px-2 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50" to="/projects">← All projects</Link>{content}</section>;
}
