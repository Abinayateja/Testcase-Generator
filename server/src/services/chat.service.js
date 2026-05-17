import { Chat } from "../models/Chat.js";
import { Generation } from "../models/Generation.js";
import { Project } from "../models/Project.js";
import { ApiError } from "../utils/ApiError.js";
import { retrieveSimilar } from "../embeddings/retrieval.service.js";
import { buildChatPrompt } from "../ai/promptBuilder.js";
import { answerWithAi } from "../ai/chatAssistant.js";

export async function createChatReply(userId, { projectId, message }) {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  const generations = await Generation.find({ projectId }).sort({ createdAt: -1 }).limit(5);
  const memories = await retrieveSimilar(projectId, message);
  const prompt = buildChatPrompt({ project, userMessage: message, memories, generations });
  const assistantMessage = await answerWithAi(prompt);

  return Chat.create({ projectId, userMessage: message, assistantMessage });
}

export async function listChats(userId, projectId) {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");
  return Chat.find({ projectId }).sort({ createdAt: 1 }).limit(100);
}
