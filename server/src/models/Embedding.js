import mongoose from "mongoose";

const embeddingSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    embedding: [{ type: Number }],
    content: { type: String, required: true },
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

export const Embedding = mongoose.model("Embedding", embeddingSchema);
