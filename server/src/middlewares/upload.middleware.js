import multer from "multer";
import path from "path";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});

export const uploadZip = multer({
  storage,
  limits: { fileSize: env.maxUploadMb * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (path.extname(file.originalname).toLowerCase() !== ".zip") {
      cb(new ApiError(400, "Only ZIP repository uploads are supported"));
      return;
    }
    cb(null, true);
  }
});
