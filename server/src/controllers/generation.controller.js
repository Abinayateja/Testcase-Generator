import * as generationService from "../services/generation.service.js";

export async function generateTests(req, res) {
  const generation = await generationService.generateTests(req.user._id, req.body);
  res.status(201).json(generation);
}

export async function regenerateTests(req, res) {
  const generation = await generationService.regenerateTests(req.user._id, req.body);
  res.status(201).json(generation);
}

export async function feedback(req, res) {
  const generation = await generationService.updateFeedback(req.user._id, req.params.id, req.body);
  res.json(generation);
}
