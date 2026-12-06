export interface FooterProps {
  note: string;
}

export default function Footer({ note }: FooterProps) {
  return <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex min-h-[74px] w-[min(100%-2.5rem,1180px)] items-center justify-between gap-5 py-4 text-[11px] text-slate-500 max-sm:flex-col max-sm:items-start"><span>CampusFlow · Web Programming</span><span>{note}</span></div></footer>;
}
