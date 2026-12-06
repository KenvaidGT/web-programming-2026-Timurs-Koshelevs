import type { ReactNode } from "react";

type StatTone = "neutral" | "positive" | "danger";

export interface StatCardProps {
  index: string;
  label: string;
  value: string;
  note: string;
  tone?: StatTone;
  children?: ReactNode;
}

const toneClasses: Record<StatTone, string> = {
  neutral: "text-slate-500",
  positive: "text-emerald-600",
  danger: "text-red-600",
};

export default function StatCard({ index, label, value, note, tone = "neutral", children }: StatCardProps) {
  return <article className="flex gap-3.5 rounded-[18px] border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(34,45,78,.04)]"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-[11px] font-extrabold text-violet-600">{index}</div><div><p className="mb-1 text-xs text-slate-500">{label}</p><strong className="block text-[26px] leading-tight">{value}</strong><span className={`mt-2 block text-[10px] font-bold ${toneClasses[tone]}`}>{note}</span>{children}</div></article>;
}
