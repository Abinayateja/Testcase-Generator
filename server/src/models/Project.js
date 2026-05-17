import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    projectName: { type: String, required: true, trim: true },
    repositoryUrl: { type: String, default: "" },
    repositorySummary: { type: String, default: "" },
    detectedTechnologies: [{ type: String }],
    routes: [{ method: String, path: String, file: String }],
    models: [{ name: String, file: String }],
    services: [{ name: String, file: String }],
    folderStructure: { type: String, default: "" },
    architectureSummary: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);
