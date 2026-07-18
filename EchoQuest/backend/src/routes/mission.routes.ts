import { Router } from "express";
import { fetchMissions } from "../controllers/mission.controller";

const router = Router();

router.get("/", fetchMissions);

export default router;