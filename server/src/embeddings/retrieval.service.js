import { Embedding } from "../models/Embedding.js";
import { cosineSimilarity, createEmbedding } from "./embedding.service.js";

export async function rememberGeneration(projectId, content, metadata = {}) {
  return Embedding.create({
    projectId,
    content,
    metadata,
    embedding: createEmbedding(content)
  });
}

export async function retrieveSimilar(projectId, query, limit = 4) {
  const queryVector = createEmbedding(query);
  const memories = await Embedding.find({ projectId }).sort({ createdAt: -1 }).limit(50);

  return memories
    .map((memory) => ({
      content: memory.content,
      metadata: memory.metadata,
      score: cosineSimilarity(queryVector, memory.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
