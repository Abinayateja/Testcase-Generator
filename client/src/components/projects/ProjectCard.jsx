import { Link } from "react-router-dom";
import { FolderKanban } from "lucide-react";
import { formatDate } from "../../utils/formatters.js";

export function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project._id}`} className="panel block p-5 transition hover:-translate-y-0.5 hover:border-brand">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold">{project.projectName}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{project.repositoryUrl || "No repository linked yet"}</p>
        </div>
        <FolderKanban className="text-brand" size={22} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>{project.generationCount || 0} generations</span>
        <span>{project.detectedTechnologies?.length || 0} technologies</span>
        <span>{formatDate(project.createdAt)}</span>
      </div>
    </Link>
  );
}
