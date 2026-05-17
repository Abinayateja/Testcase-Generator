export function detectTechnologies(files, textEntries = []) {
  const joinedFiles = files.join("\n").toLowerCase();
  const joinedText = textEntries.map((entry) => entry.content).join("\n").toLowerCase();
  const hits = new Set();

  if (joinedText.includes('"react"') || joinedFiles.includes(".jsx") || joinedFiles.includes(".tsx")) hits.add("React");
  if (joinedText.includes('"vite"') || joinedFiles.includes("vite.config")) hits.add("Vite");
  if (joinedText.includes('"express"') || joinedText.includes("express()")) hits.add("Express.js");
  if (joinedText.includes('"mongoose"') || joinedText.includes("mongoose.model")) hits.add("Mongoose");
  if (joinedText.includes('"mongodb"') || joinedText.includes("mongodb+srv")) hits.add("MongoDB");
  if (files.some((file) => file.endsWith(".ts") || file.endsWith(".tsx"))) hits.add("TypeScript");
  if (files.some((file) => file.endsWith(".js") || file.endsWith(".jsx"))) hits.add("JavaScript");
  if (joinedText.includes('"tailwindcss"') || joinedFiles.includes("tailwind.config")) hits.add("Tailwind CSS");
  if (joinedText.includes('"zustand"')) hits.add("Zustand");

  return [...hits];
}
