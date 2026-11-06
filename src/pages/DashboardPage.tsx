import type { CurrentWeather, Deadline, LoadState } from "../types";
import DeadlineSection from "../components/DeadlineSection";
import Hero from "../components/Hero";
import Resources from "../components/Resources";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import WeatherCard from "../components/WeatherCard";

export interface DashboardPageProps {
  activeCountText: string;
  activeProjectsError: boolean;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryDeadlines: () => void;
}

export default function DashboardPage({ activeCountText, activeProjectsError, deadlines, weather, onRetryDeadlines }: DashboardPageProps) {
  return <><Hero /><section className="mx-auto w-[min(100%-2.5rem,1180px)] py-[34px] pb-4"><SectionHeading eyebrow="OVERVIEW" title="Your workspace"><p className="m-0 max-w-[420px] text-sm text-slate-500">A quick snapshot of what needs attention today.</p></SectionHeading><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard index="01" label="Active projects" value={activeCountText} note="API + your projects" tone={activeProjectsError ? "danger" : "positive"} /><StatCard index="02" label="Tasks completed" value="18" note="+6 this week" tone="positive" /><StatCard index="03" label="Quiz average" value="84%" note="Last 4 quizzes" /><WeatherCard weather={weather} /></div></section><section className="mx-auto grid w-[min(100%-2.5rem,1180px)] gap-[18px] py-[34px] pb-16 lg:grid-cols-[1.45fr_.75fr]"><DeadlineSection deadlines={deadlines} onRetry={onRetryDeadlines} limit={3} /><Resources /></section><section className="mx-auto w-[min(100%-2.5rem,1180px)] pb-2" aria-label="Weekly focus"><aside className="flex items-center gap-4 rounded-2xl border border-violet-200 bg-white p-4 shadow-sm max-sm:items-start"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-lg font-bold text-violet-700" aria-hidden="true">↗</span><div className="min-w-0 flex-1"><p className="m-0 text-[11px] font-extrabold uppercase tracking-wider text-violet-700">Weekly focus</p><p className="mb-0 mt-1 text-sm text-slate-600">Your next two deadlines are listed below. Set aside time for the portfolio checkpoint.</p></div><a className="shrink-0 rounded-lg px-3 py-2 text-xs font-extrabold text-violet-700 transition hover:bg-violet-50 max-sm:hidden" href="#deadlines">View deadlines →</a></aside></section></>;
}
