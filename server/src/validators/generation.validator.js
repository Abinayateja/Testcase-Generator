import { requireFields } from "./shared.js";

export function generationSchema(body) {
  const { errors, clean } = requireFields(body, ["projectId", "testingGoal"]);
  clean.generationType = body.generationType?.trim() || "comprehensive";
  clean.codeSnippet = body.codeSnippet?.trim() || "";
  clean.instructions = body.instructions?.trim() || "";
  return { valid: errors.length === 0, errors, data: clean };
}
