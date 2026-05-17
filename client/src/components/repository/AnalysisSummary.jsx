export function AnalysisSummary({ project }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
      <section className="panel p-5">
        <h3 className="font-semibold">Detected technologies</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(project.detectedTechnologies || []).length ? project.detectedTechnologies.map((tech) => (
            <span key={tech} className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-200">{tech}</span>
          )) : <p className="text-sm text-slate-500">No technologies detected yet.</p>}
        </div>
      </section>
      <section className="panel p-5">
        <h3 className="font-semibold">Architecture summary</h3>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{project.architectureSummary || "Upload or import a repository to generate analysis."}</p>
      </section>
      <section className="panel p-5">
        <h3 className="font-semibold">Routes</h3>
        <div className="mt-3 max-h-72 space-y-2 overflow-auto text-sm">
          {(project.routes || []).map((route, index) => (
            <div key={`${route.file}-${index}`} className="rounded-md border border-slate-200 p-2 dark:border-slate-800">
              <strong>{route.method}</strong> {route.path}
              <p className="text-xs text-slate-500">{route.file}</p>
            </div>
          ))}
          {!project.routes?.length ? <p className="text-slate-500">No routes detected.</p> : null}
        </div>
      </section>
      <section className="panel p-5">
        <h3 className="font-semibold">Folder structure</h3>
        <pre className="mt-3 max-h-72 rounded-md bg-slate-950 p-3 text-xs text-slate-100">{project.folderStructure || "No folder structure available."}</pre>
      </section>
    </div>
  );
}
