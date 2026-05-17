export function summarizeFolderStructure(files = []) {
  const tree = {};

  for (const file of files.slice(0, 250)) {
    const parts = file.split("/").slice(0, 5);
    let cursor = tree;
    for (const part of parts) {
      cursor[part] ||= {};
      cursor = cursor[part];
    }
  }

  function render(node, depth = 0) {
    return Object.keys(node)
      .sort()
      .slice(0, 60)
      .map((key) => `${"  ".repeat(depth)}- ${key}${Object.keys(node[key]).length ? `\n${render(node[key], depth + 1)}` : ""}`)
      .join("\n");
  }

  return render(tree);
}

export function buildArchitectureSummary({ technologies, routes, models, services, files }) {
  return [
    `Detected ${technologies.length || "no"} primary technologies: ${technologies.join(", ") || "unknown"}.`,
    `Found ${routes.length} API route candidates, ${models.length} database model candidates, and ${services.length} service files.`,
    `Repository scan included ${files.length} relevant source files.`
  ].join(" ");
}
