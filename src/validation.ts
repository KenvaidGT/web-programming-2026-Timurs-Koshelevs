import { CATEGORIES } from "./categories";
import type { Category, Project } from "./types";

export interface FormValues {
  title: string;
  description: string;
  category: string;
  dueDate: string;
  progress: string;
}

export type FieldName = keyof FormValues;
export type FormErrors = Partial<Record<FieldName, string>>;

export const EMPTY_FORM: FormValues = {
  title: "",
  description: "",
  category: "",
  dueDate: "",
  progress: "",
};

export type ValidationResult =
  | { ok: true; project: Project }
  | { ok: false; errors: FormErrors };

const categorySet: ReadonlySet<string> = new Set(CATEGORIES);

export function isCategory(value: string): value is Category {
  return categorySet.has(value);
}

export function validate(values: FormValues): ValidationResult {
  const errors: FormErrors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (title.length < 3) errors.title = "Enter a title with at least 3 characters.";
  if (description.length < 10) errors.description = "Enter a description with at least 10 characters.";
  if (values.description.length > 200) errors.description = "Keep the description to 200 characters or fewer.";
  if (!isCategory(values.category)) errors.category = "Choose a project category.";
  if (!values.dueDate) errors.dueDate = "Choose a due date.";

  const progress = Number(values.progress);
  if (
    values.progress.trim() === "" ||
    !Number.isInteger(progress) ||
    progress < 0 ||
    progress > 100
  ) {
    errors.progress = "Enter a whole number from 0 to 100.";
  }

  if (Object.keys(errors).length > 0 || !isCategory(values.category)) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    project: {
      id: crypto.randomUUID(),
      title,
      description,
      category: values.category,
      status: progress === 100 ? "done" : "active",
      dueDate: values.dueDate,
      progress,
    },
  };
}
