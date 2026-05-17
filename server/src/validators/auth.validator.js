import { requireFields } from "./shared.js";

export function signupSchema(body) {
  const { errors, clean } = requireFields(body, ["name", "email", "password"]);
  if (clean.email && !/^\S+@\S+\.\S+$/.test(clean.email)) errors.push("email must be valid");
  if (clean.password && clean.password.length < 6) errors.push("password must be at least 6 characters");
  return { valid: errors.length === 0, errors, data: clean };
}

export function loginSchema(body) {
  const { errors, clean } = requireFields(body, ["email", "password"]);
  return { valid: errors.length === 0, errors, data: clean };
}
