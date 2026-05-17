import { Copy, Download } from "lucide-react";
import { exportApi } from "../../api/exportApi.js";

export function ExportControls({ projectId, generations }) {
  function authDownload(type) {
    const token = localStorage.getItem("testcase-generator-auth");
    const parsed = token ? JSON.parse(token) : null;
    const bearer = parsed?.state?.token;
    const url = exportApi.url(type, projectId);
    fetch(url, { headers: { Authorization: `Bearer ${bearer}` } })
      .then((response) => response.blob())
      .then((blob) => {
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = `project-tests.${type === "markdown" ? "md" : type}`;
        link.click();
        URL.revokeObjectURL(objectUrl);
      });
  }

  async function copyLatest() {
    await navigator.clipboard.writeText(generations?.[0]?.generatedContent || "");
  }

  return (
    <div className="panel flex flex-wrap items-center gap-2 p-4">
      <button className="btn btn-muted" onClick={() => authDownload("markdown")}><Download size={16} /> Markdown</button>
      <button className="btn btn-muted" onClick={() => authDownload("pdf")}><Download size={16} /> PDF</button>
      <button className="btn btn-muted" onClick={() => authDownload("json")}><Download size={16} /> JSON</button>
      <button className="btn btn-muted" onClick={copyLatest}><Copy size={16} /> Copy latest</button>
    </div>
  );
}
