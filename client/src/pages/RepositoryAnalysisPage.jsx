import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AnalysisSummary } from "../components/repository/AnalysisSummary.jsx";
import { useProjectStore } from "../store/projectStore.js";

export function RepositoryAnalysisPage() {
  const { id } = useParams();
  const { activeProject, loadProject } = useProjectStore();

  useEffect(() => {
    loadProject(id);
  }, [id, loadProject]);

  if (!activeProject) return <div className="panel p-6">Loading analysis...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Repository analysis</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{activeProject.projectName}</p>
        </div>
        <Link className="btn btn-muted" to={`/projects/${id}`}><ArrowLeft size={18} /> Workspace</Link>
      </div>
      <AnalysisSummary project={activeProject} />
      <section className="panel p-5">
        <h3 className="font-semibold">Database models</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {(activeProject.models || []).map((model, index) => (
            <div key={`${model.file}-${index}`} className="rounded-md border border-slate-200 p-3 text-sm dark:border-slate-800">
              <strong>{model.name}</strong>
              <p className="text-xs text-slate-500">{model.file}</p>
            </div>
          ))}
          {!activeProject.models?.length ? <p className="text-sm text-slate-500">No Mongoose models detected.</p> : null}
        </div>
      </section>
      <section className="panel p-5">
        <h3 className="font-semibold">Service files</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {(activeProject.services || []).map((service, index) => (
            <div key={`${service.file}-${index}`} className="rounded-md border border-slate-200 p-3 text-sm dark:border-slate-800">
              <strong>{service.name}</strong>
              <p className="text-xs text-slate-500">{service.file}</p>
            </div>
          ))}
          {!activeProject.services?.length ? <p className="text-sm text-slate-500">No service files detected.</p> : null}
        </div>
      </section>
    </div>
  );
}
