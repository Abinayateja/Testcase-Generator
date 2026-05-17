import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { BarChart3 } from "lucide-react";
import { ChatPanel } from "../components/chat/ChatPanel.jsx";
import { ExportControls } from "../components/export/ExportControls.jsx";
import { GenerationForm } from "../components/generation/GenerationForm.jsx";
import { GenerationList } from "../components/generation/GenerationList.jsx";
import { RepositoryUploader } from "../components/repository/RepositoryUploader.jsx";
import { AnalysisSummary } from "../components/repository/AnalysisSummary.jsx";
import { useProjectStore } from "../store/projectStore.js";

export function ProjectWorkspacePage() {
  const { id } = useParams();
  const { activeProject, generations, loadProject, setActiveProject, prependGeneration } = useProjectStore();

  useEffect(() => {
    loadProject(id);
  }, [id, loadProject]);

  if (!activeProject) return <div className="panel p-6">Loading workspace...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{activeProject.projectName}</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{activeProject.repositoryUrl || "Upload or import a repository to enrich AI context."}</p>
        </div>
        <Link className="btn btn-muted" to={`/projects/${id}/analysis`}><BarChart3 size={18} /> Analysis</Link>
      </div>
      <RepositoryUploader projectId={id} onAnalyzed={setActiveProject} />
      <AnalysisSummary project={activeProject} />
      <ExportControls projectId={id} generations={generations} />
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <GenerationForm projectId={id} onGenerated={prependGeneration} />
          <GenerationList generations={generations} />
        </div>
        <ChatPanel projectId={id} />
      </div>
    </div>
  );
}
