import { Link } from "react-router-dom";
import { ArrowRight, Brain, Code2, Database, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";

const features = [
  { icon: Code2, title: "Repository-aware generation", text: "Scan routes, models, services, frameworks, and folder structure before test creation." },
  { icon: Brain, title: "Memory embeddings", text: "Reuse previous generations and feedback to improve future prompts." },
  { icon: MessageSquare, title: "AI QA assistant", text: "Ask for edge cases, assertion improvements, coverage gaps, and explanations." },
  { icon: Database, title: "Project workspaces", text: "Keep generated tests, repository analysis, feedback, and exports together." },
  { icon: ShieldCheck, title: "Secure backend", text: "JWT auth, hashed passwords, upload controls, payload validation, and env-based secrets." },
  { icon: Sparkles, title: "Export-ready output", text: "Markdown, PDF, JSON, and copy-to-clipboard workflows for developer teams." }
];

export function LandingPage() {
  return (
    <div className="space-y-10">
      <section className="grid min-h-[calc(100vh-9rem)] items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-normal sm:text-6xl">Testcase Generator</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            A full-stack AI platform for generating unit, integration, API, validation, edge-case, and negative tests from repository context and developer prompts.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="btn btn-primary" to="/signup">Start generating <ArrowRight size={18} /></Link>
            <Link className="btn btn-muted" to="/login">Open workspace</Link>
          </div>
        </div>
        <div className="panel overflow-hidden p-0">
          <div className="border-b border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold dark:border-slate-800 dark:bg-slate-900">Generated API Test Preview</div>
          <pre className="min-h-96 bg-slate-950 p-5 text-sm leading-6 text-slate-100">
{`describe("POST /api/projects", () => {
  it("creates a project for an authenticated user", async () => {
    const response = await request(app)
      .post("/api/projects")
      .set("Authorization", token)
      .send({ projectName: "Billing API" });

    expect(response.status).toBe(201);
    expect(response.body.projectName).toBe("Billing API");
  });

  it("rejects missing projectName", async () => {
    const response = await request(app)
      .post("/api/projects")
      .set("Authorization", token)
      .send({});

    expect(response.status).toBe(400);
  });
});`}
          </pre>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="panel p-5">
            <feature.icon className="text-brand" size={22} />
            <h3 className="mt-4 font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{feature.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
