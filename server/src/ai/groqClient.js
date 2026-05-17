import OpenAI from "openai";
import { env } from "../config/env.js";

export function getGroqClient() {
  if (!env.groqApiKey) return null;
  return new OpenAI({
    apiKey: env.groqApiKey,
    baseURL: env.groqBaseUrl
  });
}

export async function completeWithGroq(messages, temperature = 0.2) {
  const client = getGroqClient();
  if (!client) return null;

  const completion = await client.chat.completions.create({
    model: env.groqModel,
    messages,
    temperature
  });

  return completion.choices[0]?.message?.content || "";
}
