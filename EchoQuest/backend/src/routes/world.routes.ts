import { Router } from "express";
import { fetchWorlds } from "../controllers/world.controller";

const router = Router();

router.get("/", fetchWorlds);

export default router;