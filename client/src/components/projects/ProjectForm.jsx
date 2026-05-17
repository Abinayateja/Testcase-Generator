import { useState } from "react";
import { Plus } from "lucide-react";
import { useProjectStore } from "../../store/projectStore.js";

export function ProjectForm() {
  const createProject = useProjectStore((state) => state.createProject);
  const [form, setForm] = useState({ projectName: "", repositoryUrl: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    await createProject(form);
    setForm({ projectName: "", repositoryUrl: "" });
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="panel grid gap-3 p-4 md:grid-cols-[1fr_1fr_auto]">
      <input className="input" placeholder="Project name" value={form.projectName} onChange={(event) => setForm({ ...form, projectName: event.target.value })} required />
      <input className="input" placeholder="GitHub URL optional" value={form.repositoryUrl} onChange={(event) => setForm({ ...form, repositoryUrl: event.target.value })} />
      <button className="btn btn-primary" disabled={loading}><Plus size={18} /> Create</button>
    </form>
  );
}
