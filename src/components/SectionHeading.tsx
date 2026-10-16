import type { ReactNode } from "react";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

export default function SectionHeading({ eyebrow, title, children }: SectionHeadingProps) {
  return <div className="mb-5 flex items-center justify-between gap-6 max-sm:flex-col max-sm:items-stretch"><div><p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-violet-600">{eyebrow}</p><h2 className="m-0 text-[28px] font-bold tracking-tight">{title}</h2></div>{children}</div>;
}
