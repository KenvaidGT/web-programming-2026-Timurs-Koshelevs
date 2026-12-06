import { Route, Routes } from "react-router";
import { isProjectList } from "./guards";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import DeadlinesPage from "./pages/DeadlinesPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ProjectsPage from "./pages/ProjectsPage";
import PrivacyPage from "./pages/PrivacyPage";
import { deleteMyData } from "./privacy";
import type { LoadState, Project } from "./types";
import { fetchDeadlines, fetchProjects } from "./api";
import { useFetch } from "./hooks/useFetch";

const STORAGE_KEY = "campusflow.week10.localProjects";

export function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== "success") return state;
  return { status: "success", data: [...state.data, ...local] };
}

export default function App() {
  const { state: projects, retry: onRetryProjects } = useFetch(fetchProjects);
  const { state: deadlines, retry: onRetryDeadlines } = useFetch(fetchDeadlines);
  const [localProjects, setLocalProjects] = useLocalStorage<Project[]>(STORAGE_KEY, [], isProjectList);
  const combinedProjects = withLocalProjects(projects, localProjects);
  const activeCountText = combinedProjects.status === "loading"
    ? "…"
    : combinedProjects.status === "error"
      ? "–"
      : String(combinedProjects.data.filter((project) => project.status === "active").length);

  function deleteAll(): void {
    setLocalProjects([]);
    try {
      deleteMyData(window.localStorage);
    } catch {
      // Storage may be disabled by the browser.
    }
  }

  return <Routes>
    <Route element={<Layout />}>
      <Route index element={<DashboardPage activeCountText={activeCountText} activeProjectsError={combinedProjects.status === "error"} deadlines={deadlines} onRetryDeadlines={onRetryDeadlines} />} />
      <Route path="projects" element={<ProjectsPage projects={combinedProjects} onRetry={onRetryProjects} onAdd={(project) => setLocalProjects([...localProjects, project])} />} />
      <Route path="projects/:projectId" element={<ProjectDetailsPage projects={combinedProjects} onRetry={onRetryProjects} />} />
      <Route path="deadlines" element={<DeadlinesPage deadlines={deadlines} onRetry={onRetryDeadlines} />} />
      <Route path="privacy" element={<PrivacyPage onDeleteAll={deleteAll} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>;
}

