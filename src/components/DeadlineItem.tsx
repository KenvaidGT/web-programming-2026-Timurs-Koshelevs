import type { Deadline } from "../types";

export interface DeadlineItemProps {
  deadline: Deadline;
}

export default function DeadlineItem({ deadline }: DeadlineItemProps) {
  const date = new Date(`${deadline.dueDate}T00:00:00Z`);
  return <article className="grid grid-cols-[auto_1fr_auto] items-center gap-3.5 border-b border-slate-200 px-2 py-3.5 last:border-0 max-sm:grid-cols-[auto_1fr]"><div className="grid min-h-[50px] w-[46px] content-center justify-items-center rounded-xl bg-slate-50"><strong className="text-[17px] leading-none">{new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone: "UTC" }).format(date)}</strong><span className="mt-1 text-[9px] font-extrabold text-slate-500">{new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(date).toUpperCase()}</span></div><div className="grid gap-1"><strong className="text-[13px]">{deadline.title}</strong><span className="text-[11px] text-slate-500">{deadline.course} · {deadline.time}</span></div><span className="inline-flex min-h-[25px] items-center rounded-full bg-slate-100 px-[9px] text-[10px] font-extrabold text-slate-600 max-sm:col-start-2 max-sm:justify-self-start">{deadline.dueLabel}</span></article>;
}
