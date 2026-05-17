import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Clipboard, Star, X } from "lucide-react";
import { generationApi } from "../../api/generationApi.js";
import { useProjectStore } from "../../store/projectStore.js";
import { formatDate } from "../../utils/formatters.js";

export function GenerationList({ generations }) {
  const updateGeneration = useProjectStore((state) => state.updateGeneration);
  const [editingId, setEditingId] = useState("");
  const [drafts, setDrafts] = useState({});

  async function saveFeedback(generation, status, rating = generation.feedback?.rating || 0) {
    const updated = await generationApi.feedback(generation._id, { status, rating });
    updateGeneration(updated);
  }

  async function copy(content) {
    await navigator.clipboard.writeText(content);
  }

  if (!generations?.length) {
    return <div className="panel p-6 text-sm text-slate-500">No generations yet.</div>;
  }

  return (
    <div className="space-y-4">
      {generations.map((generation) => {
        const content = drafts[generation._id] ?? generation.generatedContent;
        const editing = editingId === generation._id;
        return (
          <article key={generation._id} className="panel p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{generation.testingGoal}</h3>
                <p className="mt-1 text-xs text-slate-500">{generation.generationType} • {formatDate(generation.createdAt)}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-muted w-10 px-0" onClick={() => copy(content)} title="Copy"><Clipboard size={16} /></button>
                <button className="btn btn-muted w-10 px-0" onClick={() => saveFeedback(generation, "approved", 5)} title="Approve"><Check size={16} /></button>
                <button className="btn btn-muted w-10 px-0" onClick={() => saveFeedback(generation, "rejected", 1)} title="Reject"><X size={16} /></button>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button key={rating} onClick={() => saveFeedback(generation, generation.feedback?.status || "pending", rating)} className="text-amber">
                  <Star size={16} fill={(generation.feedback?.rating || 0) >= rating ? "currentColor" : "none"} />
                </button>
              ))}
              <span className="text-xs text-slate-500">{generation.feedback?.status || "pending"}</span>
            </div>
            <div className="mt-4">
              {editing ? (
                <>
                  <textarea className="input min-h-80 font-mono" value={content} onChange={(event) => setDrafts({ ...drafts, [generation._id]: event.target.value })} />
                  <button className="btn btn-muted mt-3" onClick={() => setEditingId("")}>Done editing locally</button>
                </>
              ) : (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              )}
              <button className="btn btn-muted mt-4" onClick={() => setEditingId(editing ? "" : generation._id)}>
                {editing ? "Preview" : "Edit output"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
