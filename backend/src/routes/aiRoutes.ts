import { Router } from "express";
import { chatWithAstrologer } from "../controllers/aiChatController";

const router = Router();
router.post("/ai/chat", chatWithAstrologer);

export default router;
