import { Route, Routes } from "react-router";
import { isProjectList } from "./guards";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import DeadlinesPage from "./pages/DeadlinesPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ProjectsPage from "./pages/ProjectsPage";
import type { CurrentWeather, Deadline, LoadState, Project } from "./types";

export interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

const STORAGE_KEY = "campusflow.week06.localProjects";

export function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== "success") return state;
  return { status: "success", data: [...state.data, ...local] };
}

export default function App({ projects, deadlines, weather, onRetryProjects, onRetryDeadlines }: AppProps) {
  const [localProjects, setLocalProjects] = useLocalStorage<Project[]>(STORAGE_KEY, [], isProjectList);
  const combinedProjects = withLocalProjects(projects, localProjects);
  const activeCountText = combinedProjects.status === "loading"
    ? "…"
    : combinedProjects.status === "error"
      ? "–"
      : String(combinedProjects.data.filter((project) => project.status === "active").length);

  return <Routes>
    <Route element={<Layout />}>
      <Route index element={<DashboardPage activeCountText={activeCountText} activeProjectsError={combinedProjects.status === "error"} deadlines={deadlines} weather={weather} onRetryDeadlines={onRetryDeadlines} />} />
      <Route path="projects" element={<ProjectsPage projects={combinedProjects} onRetry={onRetryProjects} onAdd={(project) => setLocalProjects([...localProjects, project])} />} />
      <Route path="projects/:projectId" element={<ProjectDetailsPage projects={combinedProjects} onRetry={onRetryProjects} />} />
      <Route path="deadlines" element={<DeadlinesPage deadlines={deadlines} onRetry={onRetryDeadlines} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>;
}
