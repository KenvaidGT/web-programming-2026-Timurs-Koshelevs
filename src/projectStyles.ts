import type { Category, ProjectStatus } from "./types";

export const categoryBadge: Record<Category, string> = {
  Frontend: "bg-violet-50 text-violet-700",
  API: "bg-blue-50 text-blue-700",
  JavaScript: "bg-emerald-50 text-emerald-700",
  Design: "bg-amber-50 text-amber-700",
};

export const progressColor: Record<Category, string> = {
  Frontend: "progress-violet",
  API: "progress-blue",
  JavaScript: "progress-emerald",
  Design: "progress-amber",
};

export const statusBadge: Record<ProjectStatus, string> = {
  active: "bg-blue-50 text-blue-600",
  done: "bg-emerald-50 text-emerald-700",
};

export const statusLabel: Record<ProjectStatus, string> = {
  active: "Active",
  done: "Done",
};
