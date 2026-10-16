export interface LoadingBoxProps {
  text: string;
}

export interface ErrorBoxProps {
  message: string;
  onRetry: () => void;
}

export interface EmptyBoxProps {
  title: string;
  text: string;
}

export function LoadingBox({ text }: LoadingBoxProps) {
  return <output className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 md:col-span-2 lg:col-span-3">{text}</output>;
}

export function ErrorBox({ message, onRetry }: ErrorBoxProps) {
  return <div className="grid justify-items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-6 text-center md:col-span-2 lg:col-span-3" role="alert"><p className="m-0 text-sm text-red-800">{message}</p><button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" type="button" onClick={onRetry}>Try again</button></div>;
}

export function EmptyBox({ title, text }: EmptyBoxProps) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center md:col-span-2 lg:col-span-3"><h3 className="mb-1 mt-0 text-base font-bold">{title}</h3><p className="m-0 text-sm text-slate-500">{text}</p></div>;
}
