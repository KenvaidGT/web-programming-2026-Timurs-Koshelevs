import type { ProjectFilter } from "../project-filter";

export interface ProjectFiltersProps {
  current: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

const filters: ProjectFilter[] = ["all", "active", "done"];

export default function ProjectFilters({ current, onChange }: ProjectFiltersProps) {
  return <div className="inline-flex gap-1 rounded-xl border border-slate-200 bg-white p-1 max-sm:w-full" aria-label="Project filters">{filters.map((filter) => <button key={filter} type="button" className={`rounded-lg px-3 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 max-sm:flex-1 ${current === filter ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`} data-filter={filter} aria-pressed={current === filter} onClick={() => onChange(filter)}>{filter === "all" ? "All" : filter === "active" ? "Active" : "Done"}</button>)}</div>;
}
