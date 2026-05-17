import { Router } from "express";
import { feedback, generateTests, regenerateTests } from "../controllers/generation.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { generationSchema } from "../validators/generation.validator.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.post("/tests", validate(generationSchema), asyncHandler(generateTests));
router.post("/regenerate", validate(generationSchema), asyncHandler(regenerateTests));
router.patch("/:id/feedback", asyncHandler(feedback));

export default router;
