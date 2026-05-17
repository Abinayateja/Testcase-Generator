import { completeWithGroq } from "./groqClient.js";

export async function answerWithAi(prompt) {
  const aiResult = await completeWithGroq([
    { role: "system", content: "You are a concise AI QA assistant for developers." },
    { role: "user", content: prompt }
  ]);

  return aiResult || "GROQ_API_KEY is not configured yet. I can still see the saved project context, but AI chat responses will become much stronger after you add the key in `server/.env`.";
}
