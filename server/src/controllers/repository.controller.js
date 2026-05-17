import * as repositoryService from "../services/repository.service.js";
import { ApiError } from "../utils/ApiError.js";

export async function uploadRepository(req, res) {
  if (!req.file) throw new ApiError(400, "ZIP file is required");
  const project = await repositoryService.analyzeUploadedRepository({
    projectId: req.body.projectId,
    userId: req.user._id,
    filePath: req.file.path
  });
  res.json(project);
}

export async function importGithubRepository(req, res) {
  const project = await repositoryService.analyzeGithubRepository({
    projectId: req.body.projectId,
    userId: req.user._id,
    repositoryUrl: req.body.repositoryUrl
  });
  res.json(project);
}
