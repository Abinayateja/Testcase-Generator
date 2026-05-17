const IGNORED = ["node_modules/", ".git/", "dist/", "build/", "coverage/", ".next/"];
const TEXT_EXTENSIONS = [".js", ".jsx", ".ts", ".tsx", ".json", ".md", ".env", ".css", ".html"];

export function scanZipEntries(zip) {
  return zip
    .getEntries()
    .filter((entry) => !entry.isDirectory)
    .map((entry) => entry.entryName.replace(/\\/g, "/"))
    .filter((file) => !IGNORED.some((ignored) => file.includes(ignored)));
}

export function readTextEntries(zip, files, maxFiles = 80) {
  return files
    .filter((file) => TEXT_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(ext)))
    .slice(0, maxFiles)
    .map((file) => {
      const entry = zip.getEntry(file);
      const content = entry ? zip.readAsText(entry).slice(0, 12000) : "";
      return { file, content };
    });
}
