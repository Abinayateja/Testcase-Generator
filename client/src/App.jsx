import { AppRoutes } from "./routes/AppRoutes.jsx";
import { useAuthStore } from "./store/authStore.js";

export default function App() {
  const darkMode = useAuthStore((state) => state.darkMode);
  return (
    <div className={darkMode ? "dark" : ""}>
      <AppRoutes />
    </div>
  );
}
