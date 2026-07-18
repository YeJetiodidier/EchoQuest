import { Router } from "express";
import { analyzePlayerController }
from "../controllers/playerAI.controller";

const router = Router();

router.post(
  "/analyze",
  analyzePlayerController
);

export default router;