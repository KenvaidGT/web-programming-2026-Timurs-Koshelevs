import { useState, type SubmitEvent } from "react";
import { CATEGORIES } from "../categories";
import type { Project } from "../types";
import { EMPTY_FORM, type FieldName, type FormErrors, type FormValues, validate } from "../validation";
import FormField from "./FormField";

export interface AddProjectFormProps {
  disabled: boolean;
  onAdd: (project: Project) => void;
}

const inputClasses = "rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 aria-invalid:border-red-500";

export default function AddProjectForm({ disabled, onAdd }: AddProjectFormProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  function update(name: FieldName, value: string): void {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setMessage("");
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validate(values);
    if (!result.ok) {
      setErrors(result.errors);
      setMessage("");
      return;
    }
    onAdd(result.project);
    setValues(EMPTY_FORM);
    setErrors({});
    setMessage(`"${result.project.title}" added.`);
  }

  return <form className="mt-6 rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm" noValidate onSubmit={handleSubmit}>
    <div className="mb-5"><p className="mb-2 text-[11px] font-extrabold tracking-[.14em] text-violet-600">ADD TO YOUR WORKSPACE</p><h3 className="m-0 text-xl font-bold tracking-tight">Add a project</h3></div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FormField id="projectTitle" label="Title" error={errors.title}><input className={inputClasses} id="projectTitle" name="title" type="text" value={values.title} onChange={(event) => update("title", event.target.value)} aria-invalid={errors.title !== undefined} aria-describedby="projectTitle-error" /></FormField>
      <FormField id="projectDescription" label="Description" error={errors.description}><textarea className={`${inputClasses} resize-y`} id="projectDescription" name="description" rows={3} value={values.description} onChange={(event) => update("description", event.target.value)} aria-invalid={errors.description !== undefined} aria-describedby="projectDescription-error" /><span className={`text-right text-xs font-normal ${values.description.length > 200 ? "text-red-600" : "text-slate-500"}`}>{values.description.length}/200</span></FormField>
      <FormField id="projectCategory" label="Category" error={errors.category}><select className={`${inputClasses} bg-white`} id="projectCategory" name="category" value={values.category} onChange={(event) => update("category", event.target.value)} aria-invalid={errors.category !== undefined} aria-describedby="projectCategory-error"><option value="">Choose…</option>{CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select></FormField>
      <FormField id="projectDueDate" label="Due date" error={errors.dueDate}><input className={inputClasses} id="projectDueDate" name="dueDate" type="date" value={values.dueDate} onChange={(event) => update("dueDate", event.target.value)} aria-invalid={errors.dueDate !== undefined} aria-describedby="projectDueDate-error" /></FormField>
      <FormField id="projectProgress" label="Progress (0–100%)" error={errors.progress}><input className={inputClasses} id="projectProgress" name="progress" type="number" min="0" max="100" step="1" value={values.progress} onChange={(event) => update("progress", event.target.value)} aria-invalid={errors.progress !== undefined} aria-describedby="projectProgress-error" /></FormField>
    </div>
    <button className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-5 text-sm font-bold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={disabled}>Add project</button>
    <output className="mb-0 mt-3 text-sm text-emerald-700" aria-live="polite">{message}</output>
  </form>;
}
