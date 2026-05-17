export function detectModels(textEntries = []) {
  const models = [];
  const modelRegex = /mongoose\.model\s*\(\s*["'`]([^"'`]+)["'`]/gi;

  for (const entry of textEntries) {
    let match = modelRegex.exec(entry.content);
    while (match) {
      models.push({ name: match[1], file: entry.file });
      match = modelRegex.exec(entry.content);
    }
  }

  return models;
}

export function detectServices(files = []) {
  return files
    .filter((file) => /service|services/i.test(file))
    .slice(0, 50)
    .map((file) => ({ name: file.split("/").pop(), file }));
}
