import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

export interface HeaderProps {
  userName: string;
  userInitials: string;
  course: string;
}

export default function Header({ userName, userInitials, course }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    if (!isMenuOpen) return;
    function handleKey(event: KeyboardEvent): void {
      if (event.key === "Escape") setIsMenuOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);
  const closeMenu = (): void => setIsMenuOpen(false);
  const navLink = "rounded-xl px-3 py-2 text-sm font-semibold";
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-[min(100%-2.5rem,1180px)] items-center gap-7">
        <Link className="inline-flex items-center gap-2.5 font-extrabold tracking-tight" to="/" onClick={closeMenu}><span className="grid size-[38px] place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-400 text-[13px] text-white shadow-lg shadow-violet-500/30">CF</span><span>CampusFlow</span></Link>
        <button className="ml-auto grid size-[42px] place-content-center rounded-xl text-slate-900 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 lg:hidden" type="button" aria-label="Toggle navigation" aria-controls="mainNav" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}><span className="my-[3px] block h-0.5 w-5 rounded-full bg-current" /><span className="my-[3px] block h-0.5 w-5 rounded-full bg-current" /><span className="my-[3px] block h-0.5 w-5 rounded-full bg-current" /></button>
        <nav className={`absolute left-5 right-5 top-[72px] z-10 flex flex-col items-stretch gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl lg:static lg:ml-[18px] lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${isMenuOpen ? "" : "hidden lg:flex"}`} id="mainNav">
          <NavLink className={({ isActive }) => `${navLink} ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"}`} to="/" onClick={closeMenu}>Dashboard</NavLink>
          <NavLink className={({ isActive }) => `${navLink} ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"}`} to="/projects" onClick={closeMenu}>Projects</NavLink>
          <NavLink className={({ isActive }) => `${navLink} ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"}`} to="/deadlines" onClick={closeMenu}>Deadlines</NavLink>
        </nav>
        <div className="ml-0 flex items-center gap-2.5 lg:ml-auto"><div className="grid size-[38px] place-items-center rounded-full bg-slate-900 text-xs font-extrabold text-white">{userInitials}</div><div className="hidden gap-px sm:grid"><strong className="text-[13px]">{userName}</strong><span className="text-[11px] text-slate-500">{course}</span></div></div>
      </div>
    </header>
  );
}
