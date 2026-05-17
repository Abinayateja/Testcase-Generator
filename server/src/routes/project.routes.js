import { Router } from "express";
import { createProject, getProject, listProjects } from "../controllers/project.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { projectSchema } from "../validators/project.validator.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.post("/", validate(projectSchema), asyncHandler(createProject));
router.get("/", asyncHandler(listProjects));
router.get("/:id", asyncHandler(getProject));

export default router;
