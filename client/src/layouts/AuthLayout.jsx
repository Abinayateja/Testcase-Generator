import { Link, Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 lg:grid-cols-[1fr_420px]">
        <section className="flex flex-col justify-center px-6 py-12">
          <Link to="/" className="mb-8 text-sm font-semibold text-brand">Testcase Generator</Link>
          <h1 className="max-w-2xl text-4xl font-bold tracking-normal sm:text-5xl">AI-assisted test generation for real repositories.</h1>
          <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
            Create projects, analyze code, generate tests, store feedback, and reuse memory across future QA work.
          </p>
        </section>
        <section className="flex items-center px-6 py-12">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
