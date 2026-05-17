import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BarChart3, Clock, FolderKanban } from "lucide-react";
import { EmptyState } from "../components/common/EmptyState.jsx";
import { LoadingBlock } from "../components/common/LoadingBlock.jsx";
import { ProjectCard } from "../components/projects/ProjectCard.jsx";
import { ProjectForm } from "../components/projects/ProjectForm.jsx";
import { useProjectStore } from "../store/projectStore.js";

export function DashboardPage() {
  const { projects, loading, loadProjects } = useProjectStore();

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const totalGenerations = projects.reduce((sum, project) => sum + (project.generationCount || 0), 0);
  const analyzed = projects.filter((project) => project.detectedTechnologies?.length).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Manage project workspaces, repository analysis, and generated tests.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="panel p-5"><FolderKanban className="text-brand" /><p className="mt-3 text-2xl font-bold">{projects.length}</p><p className="text-sm text-slate-500">Projects</p></div>
        <div className="panel p-5"><BarChart3 className="text-mint" /><p className="mt-3 text-2xl font-bold">{totalGenerations}</p><p className="text-sm text-slate-500">Generations</p></div>
        <div className="panel p-5"><Clock className="text-amber" /><p className="mt-3 text-2xl font-bold">{analyzed}</p><p className="text-sm text-slate-500">Analyzed repos</p></div>
      </div>
      <ProjectForm />
      {loading ? <LoadingBlock lines={5} /> : null}
      {!loading && projects.length === 0 ? (
        <EmptyState title="No projects yet" description="Create your first workspace, then upload a ZIP or import a GitHub repository." action={<Link className="btn btn-primary" to="/dashboard">Create above</Link>} />
      ) : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project._id} project={project} />)}
      </div>
    </div>
  );
}
