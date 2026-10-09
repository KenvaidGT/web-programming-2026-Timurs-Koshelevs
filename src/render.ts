import type { Category, CurrentWeather, Deadline, LoadState, Project, ProjectStatus } from "./types";

export const categoryColors: Record<Category, string> = {
  Frontend: "bg-violet-50 text-violet-700",
  API: "bg-blue-50 text-blue-700",
  JavaScript: "bg-emerald-50 text-emerald-700",
  Design: "bg-amber-50 text-amber-700",
};

const statusColors: Record<ProjectStatus, string> = {
  active: "bg-blue-50 text-blue-600",
  done: "bg-emerald-50 text-emerald-700",
};

const progressColors: Record<Category, string> = {
  Frontend: "bg-violet-600",
  API: "bg-blue-500",
  JavaScript: "bg-emerald-600",
  Design: "bg-amber-500",
};

function createTextElement<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  text: string,
  className: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function formatShortDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function createProjectCard(project: Project): HTMLElement {
  const card = document.createElement("article");
  card.className =
    "project-card rounded-[18px] border border-slate-200 bg-white p-[22px] transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_50px_rgba(34,45,78,.12)]";
  card.dataset.status = project.status;

  const top = document.createElement("div");
  top.className = "flex items-center justify-between gap-3";
  top.append(
    createTextElement(
      "span",
      project.category,
      `inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${categoryColors[project.category]}`,
    ),
    createTextElement(
      "span",
      project.status === "done" ? "Done" : "Active",
      `inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold ${statusColors[project.status]}`,
    ),
  );

  const title = createTextElement(
    "h3",
    project.title,
    "mb-2 mt-6 text-xl font-bold tracking-tight",
  );
  const description = createTextElement(
    "p",
    project.description,
    "min-h-[66px] text-[13px] text-slate-500",
  );

  const meta = document.createElement("div");
  meta.className =
    "my-[22px] mb-2 flex items-center justify-between gap-3 text-[10px] font-bold text-slate-500";
  meta.append(
    createTextElement("span", `${project.status === "done" ? "Submitted" : "Due"} ${formatShortDate(project.dueDate)}`, ""),
    createTextElement("span", `${project.progress}% complete`, ""),
  );

  const progressTrack = document.createElement("div");
  progressTrack.className = "h-[7px] overflow-hidden rounded-full bg-slate-200";
  progressTrack.setAttribute("role", "progressbar");
  progressTrack.setAttribute("aria-label", `${project.title} progress`);
  progressTrack.setAttribute("aria-valuemin", "0");
  progressTrack.setAttribute("aria-valuemax", "100");
  progressTrack.setAttribute("aria-valuenow", String(project.progress));

  const progressFill = document.createElement("div");
  progressFill.className = `h-full rounded-full ${progressColors[project.category]}`;
  progressFill.style.width = `${project.progress}%`;
  progressTrack.append(progressFill);

  const link = createTextElement(
    "a",
    project.status === "done" ? "View submission →" : "Open project →",
    "mt-[18px] inline-block text-xs font-extrabold text-violet-600 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600",
  );
  link.href = "#";

  card.append(top, title, description, meta, progressTrack, link);
  return card;
}

function renderStateMessage(message: string, role: "status" | "alert"): HTMLElement {
  const element = createTextElement("p", message, "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 md:col-span-2 lg:col-span-3");
  element.setAttribute("role", role);
  return element;
}

function renderRetry(message: string, retry: () => void): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "grid justify-items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-6 text-center md:col-span-2 lg:col-span-3";
  const text = createTextElement("p", message, "m-0 text-sm text-red-800");
  text.setAttribute("role", "alert");
  const button = createTextElement("button", "Try again", "rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700");
  button.type = "button";
  button.addEventListener("click", retry);
  wrapper.append(text, button);
  return wrapper;
}

export function renderProjects(
  state: LoadState<readonly Project[]>,
  container: HTMLElement,
  filter: ProjectStatus | "all",
  retry: () => void,
): void {
  if (state.status === "loading") {
    container.replaceChildren(renderStateMessage("Loading projects…", "status"));
    return;
  }
  if (state.status === "error") {
    container.replaceChildren(renderRetry(state.message, retry));
    return;
  }
  const cards = state.data.filter((project) => filter === "all" || project.status === filter).map(createProjectCard);
  if (cards.length === 0) {
    const emptyState = createTextElement(
      "p",
      state.data.length === 0 ? "No projects available." : "No projects match this filter.",
      "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 md:col-span-2 lg:col-span-3",
    );
    container.replaceChildren(emptyState);
    return;
  }
  container.replaceChildren(...cards);
}

function createDeadlineItem(deadline: Deadline): HTMLElement {
  const item = document.createElement("article");
  item.className =
    "grid grid-cols-[auto_1fr_auto] items-center gap-3.5 border-b border-slate-200 px-2 py-3.5 last:border-0 max-sm:grid-cols-[auto_1fr]";

  const date = new Date(`${deadline.dueDate}T00:00:00Z`);
  const dateBox = document.createElement("div");
  dateBox.className =
    "grid min-h-[50px] w-[46px] content-center justify-items-center rounded-xl bg-slate-50";
  dateBox.append(
    createTextElement("strong", new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone: "UTC" }).format(date), "text-[17px] leading-none"),
    createTextElement("span", new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(date).toUpperCase(), "mt-1 text-[9px] font-extrabold text-slate-500"),
  );

  const copy = document.createElement("div");
  copy.className = "grid gap-1";
  copy.append(
    createTextElement("strong", deadline.title, "text-[13px]"),
    createTextElement("span", `${deadline.course} · ${deadline.time}`, "text-[11px] text-slate-500"),
  );

  const badge = createTextElement(
    "span",
    deadline.dueLabel,
    "inline-flex min-h-[25px] items-center rounded-full bg-slate-100 px-[9px] text-[10px] font-extrabold text-slate-600 max-sm:col-start-2 max-sm:justify-self-start",
  );
  item.append(dateBox, copy, badge);
  return item;
}

export function renderDeadlines(
  state: LoadState<readonly Deadline[]>,
  container: HTMLElement,
  retry: () => void,
): void {
  if (state.status === "loading") {
    container.replaceChildren(renderStateMessage("Loading deadlines…", "status"));
  } else if (state.status === "error") {
    container.replaceChildren(renderRetry(state.message, retry));
  } else if (state.data.length === 0) {
    container.replaceChildren(renderStateMessage("No upcoming deadlines.", "status"));
  } else {
    container.replaceChildren(...state.data.map(createDeadlineItem));
  }
}

export function renderWeather(state: LoadState<CurrentWeather>, container: HTMLElement): void {
  if (state.status === "loading") container.textContent = "…";
  else if (state.status === "error") container.textContent = "Weather unavailable";
  else container.textContent = `${Math.round(state.data.temperature)}°C · ${Math.round(state.data.windSpeed)} km/h wind`;
}
