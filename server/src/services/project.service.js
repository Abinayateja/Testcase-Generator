import { Project } from "../models/Project.js";
import { Generation } from "../models/Generation.js";
import { ApiError } from "../utils/ApiError.js";

export async function createProject(userId, data) {
  return Project.create({ userId, projectName: data.projectName, repositoryUrl: data.repositoryUrl });
}

export async function listProjects(userId) {
  const projects = await Project.find({ userId }).sort({ createdAt: -1 });
  const generationCounts = await Generation.aggregate([
    { $match: { projectId: { $in: projects.map((project) => project._id) } } },
    { $group: { _id: "$projectId", count: { $sum: 1 } } }
  ]);
  const counts = new Map(generationCounts.map((item) => [String(item._id), item.count]));
  return projects.map((project) => ({ ...project.toObject(), generationCount: counts.get(String(project._id)) || 0 }));
}

export async function getProject(userId, projectId) {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");
  const generations = await Generation.find({ projectId }).sort({ createdAt: -1 }).limit(25);
  return { project, generations };
}
