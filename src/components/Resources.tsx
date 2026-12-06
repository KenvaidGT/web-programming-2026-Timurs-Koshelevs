const resources = [
  ["01", "Course repository", "Starter code and weekly tasks"],
  ["02", "Reference notes", "Quick examples and explanations"],
  ["03", "Submission guide", "Checklist before you submit"],
];

export default function Resources() {
  return <aside className="rounded-[18px] border border-slate-200 bg-white p-6" id="resources"><p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-violet-600">RESOURCES</p><h2 className="m-0 text-[28px] font-bold tracking-tight">Useful links</h2><p className="my-2 mb-[18px] text-[13px] text-slate-500">Keep these close while working through the project.</p><div className="grid gap-2">{resources.map(([number, title, subtitle]) => <a key={number} className="flex items-center gap-3 rounded-[13px] border border-slate-200 p-3 transition hover:border-violet-200 hover:bg-slate-50" href="#projects"><span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-violet-50 text-[10px] font-extrabold text-violet-600">{number}</span><span className="grid gap-0.5"><strong className="text-xs">{title}</strong><small className="text-[10px] text-slate-500">{subtitle}</small></span></a>)}</div><div className="mt-[18px] rounded-[13px] border border-amber-200 bg-amber-50 p-3.5"><strong className="text-[11px] text-amber-800">Tip</strong><p className="mb-0 mt-1 text-[11px] text-amber-950">Use browser DevTools to inspect network requests and verify your data.</p></div></aside>;
}
