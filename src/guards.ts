import { isCategory } from "./validation";
import type { Deadline, Project } from "./types";

export function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isProject(value: unknown): value is Project {
  return isRecord(value) && typeof value.id === "string" &&
    typeof value.title === "string" && typeof value.description === "string" &&
    typeof value.category === "string" && isCategory(value.category) &&
    (value.status === "active" || value.status === "done") &&
    typeof value.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.dueDate) &&
    typeof value.progress === "number" && Number.isInteger(value.progress) &&
    value.progress >= 0 && value.progress <= 100;
}

export function isDeadline(value: unknown): value is Deadline {
  return isRecord(value) && typeof value.title === "string" &&
    typeof value.course === "string" && typeof value.dueDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.dueDate) && typeof value.time === "string" &&
    typeof value.dueLabel === "string";
}

export function isProjectList(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(isProject);
}
