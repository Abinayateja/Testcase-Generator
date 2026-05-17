import { useState } from "react";
import { Github, Upload } from "lucide-react";
import { repositoryApi } from "../../api/repositoryApi.js";

export function RepositoryUploader({ projectId, onAnalyzed }) {
  const [file, setFile] = useState(null);
  const [repositoryUrl, setRepositoryUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpload(event) {
    event.preventDefault();
    if (!file) return;
    setLoading(true);
    const project = await repositoryApi.upload(projectId, file);
    onAnalyzed(project);
    setLoading(false);
  }

  async function handleGithub(event) {
    event.preventDefault();
    setLoading(true);
    const project = await repositoryApi.github({ projectId, repositoryUrl });
    onAnalyzed(project);
    setLoading(false);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <form onSubmit={handleUpload} className="panel p-4">
        <label className="label">Upload repository ZIP</label>
        <div className="flex gap-3">
          <input className="input" type="file" accept=".zip" onChange={(event) => setFile(event.target.files?.[0])} />
          <button className="btn btn-primary" disabled={loading || !file}><Upload size={18} /> Upload</button>
        </div>
      </form>
      <form onSubmit={handleGithub} className="panel p-4">
        <label className="label">Import GitHub repository</label>
        <div className="flex gap-3">
          <input className="input" placeholder="https://github.com/owner/repo" value={repositoryUrl} onChange={(event) => setRepositoryUrl(event.target.value)} />
          <button className="btn btn-primary" disabled={loading || !repositoryUrl}><Github size={18} /> Import</button>
        </div>
      </form>
    </div>
  );
}
