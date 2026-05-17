import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore.js";

export function AuthForm({ mode }) {
  const navigate = useNavigate();
  const { login, signup, loading, error } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const isSignup = mode === "signup";

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSignup) await signup(form);
    else await login({ email: form.email, password: form.password });
    navigate("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="panel w-full p-6">
      <h2 className="text-2xl font-bold">{isSignup ? "Create account" : "Welcome back"}</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {isSignup ? "Start a workspace for AI-generated tests." : "Continue your QA workflow."}
      </p>
      <div className="mt-6 space-y-4">
        {isSignup ? (
          <label>
            <span className="label">Name</span>
            <input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
        ) : null}
        <label>
          <span className="label">Email</span>
          <input className="input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </label>
        <label>
          <span className="label">Password</span>
          <input className="input" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required minLength={6} />
        </label>
      </div>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      <button className="btn btn-primary mt-6 w-full" disabled={loading}>{loading ? "Working..." : isSignup ? "Create account" : "Login"}</button>
    </form>
  );
}
