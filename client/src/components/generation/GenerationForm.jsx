import { useState } from "react";
import { Sparkles } from "lucide-react";
import { useGenerationStore } from "../../store/generationStore.js";
import { GENERATION_TYPES } from "../../utils/constants.js";

export function GenerationForm({ projectId, onGenerated }) {
  const { generate, loading, error } = useGenerationStore();
  const [form, setForm] = useState({
    generationType: "comprehensive",
    testingGoal: "",
    codeSnippet: "",
    instructions: ""
  });

  async function handleSubmit(event) {
    event.preventDefault();
    const generation = await generate({ projectId, ...form });
    onGenerated(generation);
    setForm({ ...form, testingGoal: "", codeSnippet: "", instructions: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">Generate tests</h3>
        <select className="input max-w-48" value={form.generationType} onChange={(event) => setForm({ ...form, generationType: event.target.value })}>
          {GENERATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
      </div>
      <div className="mt-4 space-y-4">
        <label>
          <span className="label">Testing goal</span>
          <input className="input" value={form.testingGoal} onChange={(event) => setForm({ ...form, testingGoal: event.target.value })} placeholder="Generate API tests for auth and project creation" required />
        </label>
        <label>
          <span className="label">Code snippet optional</span>
          <textarea className="input min-h-32 font-mono" value={form.codeSnippet} onChange={(event) => setForm({ ...form, codeSnippet: event.target.value })} />
        </label>
        <label>
          <span className="label">Instructions optional</span>
          <textarea className="input min-h-20" value={form.instructions} onChange={(event) => setForm({ ...form, instructions: event.target.value })} placeholder="Use Jest and Supertest, include negative cases" />
        </label>
      </div>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <button className="btn btn-primary mt-4" disabled={loading}><Sparkles size={18} /> {loading ? "Generating..." : "Generate"}</button>
    </form>
  );
}
