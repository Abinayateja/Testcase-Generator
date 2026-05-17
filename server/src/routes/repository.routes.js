import { Router } from "express";
import { importGithubRepository, uploadRepository } from "../controllers/repository.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { uploadZip } from "../middlewares/upload.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.post("/upload", uploadZip.single("repository"), asyncHandler(uploadRepository));
router.post("/github", asyncHandler(importGithubRepository));

export default router;
