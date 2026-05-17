import * as exportService from "../services/export.service.js";

export async function markdown(req, res) {
  const data = await exportService.getExportData(req.user._id, req.params.projectId);
  const content = exportService.toMarkdown(data);
  res.setHeader("Content-Type", "text/markdown");
  res.setHeader("Content-Disposition", `attachment; filename="${data.project.projectName}-tests.md"`);
  res.send(content);
}

export async function json(req, res) {
  const data = await exportService.getExportData(req.user._id, req.params.projectId);
  res.json(data);
}

export async function pdf(req, res) {
  const data = await exportService.getExportData(req.user._id, req.params.projectId);
  const markdown = exportService.toMarkdown(data);
  const buffer = await exportService.pdfBufferFromMarkdown(markdown);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${data.project.projectName}-tests.pdf"`);
  res.send(buffer);
}
