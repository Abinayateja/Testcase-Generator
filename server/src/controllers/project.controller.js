import * as projectService from "../services/project.service.js";

export async function createProject(req, res) {
  const project = await projectService.createProject(req.user._id, req.body);
  res.status(201).json(project);
}

export async function listProjects(req, res) {
  const projects = await projectService.listProjects(req.user._id);
  res.json(projects);
}

export async function getProject(req, res) {
  const result = await projectService.getProject(req.user._id, req.params.id);
  res.json(result);
}
