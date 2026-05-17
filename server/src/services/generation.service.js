import { Generation } from "../models/Generation.js";
import { Project } from "../models/Project.js";
import { ApiError } from "../utils/ApiError.js";
import { retrieveSimilar, rememberGeneration } from "../embeddings/retrieval.service.js";
import { buildTestPrompt } from "../ai/promptBuilder.js";
import { generateTestsWithAi } from "../ai/testGenerator.js";

export async function generateTests(userId, payload) {
  const project = await Project.findOne({ _id: payload.projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  const memories = await retrieveSimilar(project._id, `${payload.testingGoal}\n${payload.codeSnippet}\n${payload.instructions}`);
  const prompt = buildTestPrompt({ project, memories, ...payload });
  const generatedContent = await generateTestsWithAi(prompt);
  const generation = await Generation.create({
    projectId: project._id,
    generationType: payload.generationType,
    testingGoal: payload.testingGoal,
    generatedContent,
    qualityScore: 0
  });
  await rememberGeneration(project._id, generatedContent, { generationId: generation._id, testingGoal: payload.testingGoal });
  return generation;
}

export async function regenerateTests(userId, payload) {
  return generateTests(userId, {
    ...payload,
    instructions: `${payload.instructions || ""}\nRegenerate with stronger assertions, clearer edge cases, and improved expected outputs.`.trim()
  });
}

export async function updateFeedback(userId, generationId, feedback) {
  const generation = await Generation.findById(generationId);
  if (!generation) throw new ApiError(404, "Generation not found");
  const project = await Project.findOne({ _id: generation.projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  generation.feedback = {
    status: feedback.status || generation.feedback.status,
    rating: Number(feedback.rating || generation.feedback.rating || 0),
    notes: feedback.notes || generation.feedback.notes || ""
  };
  generation.qualityScore = generation.feedback.rating;
  await generation.save();
  await rememberGeneration(project._id, `Feedback: ${JSON.stringify(generation.feedback)}\n${generation.generatedContent}`, {
    generationId: generation._id,
    kind: "feedback"
  });
  return generation;
}
