import { Link } from "react-router";

export interface FooterProps {
  note: string;
}

export default function Footer({ note }: FooterProps) {
  return <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex min-h-[74px] w-[min(100%-2.5rem,1180px)] items-center justify-between gap-5 py-4 text-[11px] text-slate-500 max-sm:flex-col max-sm:items-start"><span>CampusFlow · Web Programming</span><div className="flex items-center gap-4"><span>{note}</span><Link className="font-bold text-violet-700 hover:text-violet-900 focus-visible:outline-2 focus-visible:outline-violet-600" to="/privacy">Privacy</Link></div></div></footer>;
}
