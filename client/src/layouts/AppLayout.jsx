import { Link, Outlet, useNavigate } from "react-router-dom";
import { Bot, LogOut, Moon, Sun } from "lucide-react";
import { useAuthStore } from "../store/authStore.js";

export function AppLayout() {
  const { user, logout, darkMode, toggleDarkMode } = useAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-brand text-white"><Bot size={20} /></span>
            Testcase Generator
          </Link>
          <div className="flex items-center gap-2">
            <button className="btn btn-muted w-10 px-0" onClick={toggleDarkMode} title="Toggle dark mode">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <>
                <Link className="btn btn-muted" to="/dashboard">{user.name}</Link>
                <button className="btn btn-muted w-10 px-0" onClick={handleLogout} title="Log out"><LogOut size={18} /></button>
              </>
            ) : (
              <>
                <Link className="btn btn-muted" to="/login">Login</Link>
                <Link className="btn btn-primary" to="/signup">Signup</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
