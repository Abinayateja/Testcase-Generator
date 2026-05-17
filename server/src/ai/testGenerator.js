import { completeWithGroq } from "./groqClient.js";

export async function generateTestsWithAi(prompt) {
  const aiResult = await completeWithGroq([
    { role: "system", content: "You generate high-quality developer test suites." },
    { role: "user", content: prompt }
  ]);

  if (aiResult) return aiResult;

  return [
    "# Generated Test Plan",
    "",
    "## Strategy",
    "GROQ_API_KEY is not configured, so this deterministic fallback was generated from the project context. Add your Groq key in `server/.env` for AI-authored tests.",
    "",
    "## Test Cases",
    "- Happy-path behavior with valid inputs.",
    "- Validation failure when required fields are missing.",
    "- Authentication or authorization failure where protected resources are involved.",
    "- Edge cases for empty arrays, null values, malformed payloads, and duplicate records.",
    "- Integration behavior across controller, service, and database layers.",
    "",
    "## Example Test Code",
    "```js",
    "describe('generated test suite', () => {",
    "  it('handles the primary success path', async () => {",
    "    expect(true).toBe(true);",
    "  });",
    "});",
    "```",
    "",
    "## Mock Data",
    "- Valid user/project payloads.",
    "- Invalid payloads with missing required fields.",
    "",
    "## Expected Results",
    "- Success cases return expected data and status codes.",
    "- Failure cases return stable error messages without leaking internals.",
    "",
    "## Coverage Gaps",
    "- Replace fallback cases with AI-generated tests after configuring Groq."
  ].join("\n");
}
