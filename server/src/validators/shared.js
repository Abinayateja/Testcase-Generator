export function requireFields(data, fields) {
  const errors = [];
  const clean = {};

  for (const field of fields) {
    const value = typeof data[field] === "string" ? data[field].trim() : data[field];
    if (!value) errors.push(`${field} is required`);
    clean[field] = value;
  }

  return { errors, clean };
}
