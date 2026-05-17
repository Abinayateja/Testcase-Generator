export function detectRoutes(textEntries = []) {
  const routes = [];
  const routeRegex = /\b(router|app)\.(get|post|put|patch|delete)\s*\(\s*["'`]([^"'`]+)["'`]/gi;

  for (const entry of textEntries) {
    let match = routeRegex.exec(entry.content);
    while (match) {
      routes.push({ method: match[2].toUpperCase(), path: match[3], file: entry.file });
      match = routeRegex.exec(entry.content);
    }
  }

  return routes.slice(0, 100);
}
