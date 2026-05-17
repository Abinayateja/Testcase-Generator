import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";
import repositoryRoutes from "./routes/repository.routes.js";
import generationRoutes from "./routes/generation.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import exportRoutes from "./routes/export.routes.js";
import { errorMiddleware, notFound } from "./middlewares/error.middleware.js";

export const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/repositories", repositoryRoutes);
app.use("/api/generate", generationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/export", exportRoutes);

app.use(notFound);
app.use(errorMiddleware);
