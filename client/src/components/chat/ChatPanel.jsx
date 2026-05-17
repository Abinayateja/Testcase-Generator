import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { useChatStore } from "../../store/chatStore.js";

export function ChatPanel({ projectId }) {
  const { messages, loading, loadMessages, sendMessage } = useChatStore();
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (projectId) loadMessages(projectId);
  }, [projectId, loadMessages]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) return;
    await sendMessage({ projectId, message });
    setMessage("");
  }

  return (
    <section className="panel flex h-full min-h-[520px] flex-col p-4">
      <h3 className="font-semibold">AI QA chat</h3>
      <div className="mt-4 flex-1 space-y-3 overflow-auto">
        {messages.map((item) => (
          <div key={item._id} className="space-y-2 text-sm">
            <div className="rounded-md bg-slate-100 p-3 dark:bg-slate-800">{item.userMessage}</div>
            <div className="rounded-md border border-slate-200 p-3 dark:border-slate-800">{item.assistantMessage}</div>
          </div>
        ))}
        {!messages.length ? <p className="text-sm text-slate-500">Ask about missing tests, assertions, edge cases, or coverage gaps.</p> : null}
      </div>
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input className="input" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Identify missing edge cases" />
        <button className="btn btn-primary w-10 px-0" disabled={loading} title="Send"><Send size={18} /></button>
      </form>
    </section>
  );
}
