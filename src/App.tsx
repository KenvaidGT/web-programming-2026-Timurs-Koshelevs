import type { CurrentWeather, Deadline, LoadState, Project } from "./types";
import { isProjectList } from "./guards";
import { useLocalStorage } from "./hooks/useLocalStorage";
import DeadlineSection from "./components/DeadlineSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectSection from "./components/ProjectSection";
import Resources from "./components/Resources";
import SectionHeading from "./components/SectionHeading";
import StatCard from "./components/StatCard";
import WeatherCard from "./components/WeatherCard";

export interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

const STORAGE_KEY = "campusflow.week05.localProjects";

export function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== "success") return state;
  return { status: "success", data: [...state.data, ...local] };
}

export default function App({ projects, deadlines, weather, onRetryProjects, onRetryDeadlines }: AppProps) {
  const [localProjects, setLocalProjects] = useLocalStorage<Project[]>(STORAGE_KEY, [], isProjectList);
  const combinedProjects = withLocalProjects(projects, localProjects);
  const activeCount = combinedProjects.status === "loading"
    ? "…"
    : combinedProjects.status === "error"
      ? "–"
      : String(combinedProjects.data.filter((project) => project.status === "active").length);
  return <><Header userName="Alex Student" userInitials="AZ" course="Web Programming" /><main><Hero /><section className="mx-auto w-[min(100%-2.5rem,1180px)] py-[34px] pb-4"><SectionHeading eyebrow="OVERVIEW" title="Your workspace"><p className="m-0 max-w-[420px] text-sm text-slate-500">A quick snapshot of what needs attention today.</p></SectionHeading><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard index="01" label="Active projects" value={activeCount} note="API + your projects" tone={combinedProjects.status === "error" ? "danger" : "positive"} /><StatCard index="02" label="Tasks completed" value="18" note="+6 this week" tone="positive" /><StatCard index="03" label="Quiz average" value="84%" note="Last 4 quizzes" /><WeatherCard weather={weather} /></div></section><ProjectSection projects={combinedProjects} onRetry={onRetryProjects} onAdd={(project) => setLocalProjects([...localProjects, project])} /><section className="mx-auto grid w-[min(100%-2.5rem,1180px)] gap-[18px] py-[34px] pb-16 lg:grid-cols-[1.45fr_.75fr]"><DeadlineSection deadlines={deadlines} onRetry={onRetryDeadlines} /><Resources /></section><section className="mx-auto w-[min(100%-2.5rem,1180px)] pb-2" aria-label="Weekly focus"><aside className="flex items-center gap-4 rounded-2xl border border-violet-200 bg-white p-4 shadow-sm max-sm:items-start"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-lg font-bold text-violet-700" aria-hidden="true">↗</span><div className="min-w-0 flex-1"><p className="m-0 text-[11px] font-extrabold uppercase tracking-wider text-violet-700">Weekly focus</p><p className="mb-0 mt-1 text-sm text-slate-600">Your next two deadlines are listed below. Set aside time for the portfolio checkpoint.</p></div><a className="shrink-0 rounded-lg px-3 py-2 text-xs font-extrabold text-violet-700 transition hover:bg-violet-50 max-sm:hidden" href="#deadlines">View deadlines →</a></aside></section></main><Footer note="Semester dashboard · React + TypeScript" /></>;
}
