import { requireFields } from "./shared.js";

export function projectSchema(body) {
  const { errors, clean } = requireFields(body, ["projectName"]);
  clean.repositoryUrl = body.repositoryUrl?.trim() || "";
  return { valid: errors.length === 0, errors, data: clean };
}
