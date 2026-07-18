import { Router } from "express";
import { completeMission } from "../controllers/progress.controller";

const router = Router();

router.post(
  "/complete",
  completeMission
);

export default router;