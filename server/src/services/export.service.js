import PDFDocument from "pdfkit";
import { Generation } from "../models/Generation.js";
import { Project } from "../models/Project.js";
import { ApiError } from "../utils/ApiError.js";

export async function getExportData(userId, projectId) {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");
  const generations = await Generation.find({ projectId }).sort({ createdAt: -1 });
  return { project, generations };
}

export function toMarkdown({ project, generations }) {
  return [
    `# ${project.projectName} Test Generations`,
    "",
    "## Repository Summary",
    project.architectureSummary || "No repository analysis available.",
    "",
    "## Generated Tests",
    ...generations.map((generation, index) => [
      `### ${index + 1}. ${generation.testingGoal}`,
      `Type: ${generation.generationType}`,
      `Feedback: ${generation.feedback?.status || "pending"} (${generation.feedback?.rating || 0}/5)`,
      "",
      generation.generatedContent
    ].join("\n"))
  ].join("\n");
}

export function pdfBufferFromMarkdown(markdown) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 48 });
    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.fontSize(11).text(markdown, { lineGap: 4 });
    doc.end();
  });
}
