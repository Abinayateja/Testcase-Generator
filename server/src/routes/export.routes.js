import { Router } from "express";
import { json, markdown, pdf } from "../controllers/export.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.get("/markdown/:projectId", asyncHandler(markdown));
router.get("/pdf/:projectId", asyncHandler(pdf));
router.get("/json/:projectId", asyncHandler(json));

export default router;
