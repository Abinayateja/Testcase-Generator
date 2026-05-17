import AdmZip from "adm-zip";
import axios from "axios";
import { Project } from "../models/Project.js";
import { ApiError } from "../utils/ApiError.js";
import { scanZipEntries, readTextEntries } from "../parsing/fileScanner.js";
import { detectTechnologies } from "../parsing/frameworkDetector.js";
import { detectRoutes } from "../parsing/routeDetector.js";
import { detectModels, detectServices } from "../parsing/modelDetector.js";
import { buildArchitectureSummary, summarizeFolderStructure } from "../parsing/structureSummarizer.js";

function analyzeZip(zip) {
  const files = scanZipEntries(zip);
  const textEntries = readTextEntries(zip, files);
  const detectedTechnologies = detectTechnologies(files, textEntries);
  const routes = detectRoutes(textEntries);
  const models = detectModels(textEntries);
  const services = detectServices(files);
  const folderStructure = summarizeFolderStructure(files);
  const architectureSummary = buildArchitectureSummary({ technologies: detectedTechnologies, routes, models, services, files });

  return {
    repositorySummary: architectureSummary,
    detectedTechnologies,
    routes,
    models,
    services,
    folderStructure,
    architectureSummary
  };
}

export async function analyzeUploadedRepository({ projectId, userId, filePath }) {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  const zip = new AdmZip(filePath);
  const analysis = analyzeZip(zip);
  Object.assign(project, analysis);
  await project.save();
  return project;
}

export async function analyzeGithubRepository({ projectId, userId, repositoryUrl }) {
  if (!/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(repositoryUrl.trim())) {
    throw new ApiError(400, "repositoryUrl must be a GitHub repository URL");
  }

  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  const [owner, repoWithSuffix] = repositoryUrl.replace("https://github.com/", "").split("/");
  const repo = repoWithSuffix.replace(/\.git$/, "");
  const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}/zipball`, { responseType: "arraybuffer" });
  const zip = new AdmZip(Buffer.from(response.data));
  const analysis = analyzeZip(zip);

  Object.assign(project, analysis, { repositoryUrl });
  await project.save();
  return project;
}
