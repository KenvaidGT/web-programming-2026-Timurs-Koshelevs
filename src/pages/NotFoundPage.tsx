import { Link, useLocation } from "react-router";

export default function NotFoundPage() {
  const { pathname } = useLocation();
  return <section className="mx-auto grid min-h-[55vh] w-[min(100%-2.5rem,760px)] content-center justify-items-start py-16"><p className="mb-2 text-[11px] font-extrabold tracking-[.14em] text-violet-600">404</p><h1 className="m-0 text-4xl font-bold tracking-tight">Page not found</h1><p className="mt-4 text-slate-500">There is no CampusFlow page at <code className="rounded bg-slate-100 px-1.5 py-1 text-slate-800">{pathname}</code>.</p><Link className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-violet-600 px-5 text-sm font-bold text-white hover:bg-violet-700" to="/">Back to dashboard</Link></section>;
}
