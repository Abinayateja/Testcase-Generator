import { Router } from "express";
import { createChat, listChats } from "../controllers/chat.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.post("/", asyncHandler(createChat));
router.get("/", asyncHandler(listChats));

export default router;
