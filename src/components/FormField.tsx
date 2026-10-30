import type { ReactNode } from "react";

export interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export default function FormField({ id, label, error, children }: FormFieldProps) {
  return <div className="grid content-start gap-1.5 text-xs font-bold text-slate-700"><label htmlFor={id}>{label}</label>{children}<span className="min-h-4 text-xs font-normal text-red-600" id={`${id}-error`} aria-live="polite">{error}</span></div>;
}
