export function buildTestPrompt({ project, testingGoal, generationType, codeSnippet, instructions, memories }) {
  return [
    "You are an expert QA engineer. Generate production-quality tests with clear scenarios, mock data, expected outputs, and edge cases.",
    "Return Markdown with sections: Strategy, Test Cases, Example Test Code, Mock Data, Expected Results, Coverage Gaps.",
    "Repository context:",
    project?.architectureSummary || "No repository analysis available.",
    `Technologies: ${(project?.detectedTechnologies || []).join(", ") || "unknown"}`,
    `Routes: ${(project?.routes || []).map((route) => `${route.method} ${route.path}`).slice(0, 20).join(", ") || "none detected"}`,
    `Testing goal: ${testingGoal}`,
    `Generation type: ${generationType}`,
    codeSnippet ? `Code snippet:\n${codeSnippet}` : "",
    instructions ? `Additional instructions:\n${instructions}` : "",
    memories?.length ? `Relevant previous generations:\n${memories.map((memory) => memory.content.slice(0, 1200)).join("\n---\n")}` : "",
    "Prefer concrete assertions, negative cases, validation cases, and integration boundaries."
  ].filter(Boolean).join("\n\n");
}

export function buildChatPrompt({ project, userMessage, memories, generations }) {
  return [
    "You are a project-aware AI QA assistant. Answer using repository context and previous generated tests.",
    "Be specific, practical, and point out missing tests or assertion improvements when useful.",
    `Repository context: ${project?.architectureSummary || "No repository context available."}`,
    `Technologies: ${(project?.detectedTechnologies || []).join(", ") || "unknown"}`,
    generations?.length ? `Recent generations:\n${generations.map((item) => item.generatedContent.slice(0, 1000)).join("\n---\n")}` : "",
    memories?.length ? `Relevant memory:\n${memories.map((memory) => memory.content.slice(0, 1000)).join("\n---\n")}` : "",
    `User question: ${userMessage}`
  ].filter(Boolean).join("\n\n");
}
