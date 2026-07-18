import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import worldRoutes from "./routes/world.routes";
import missionRoutes from "./routes/mission.routes";
import progressRoutes from "./routes/progress.routes";
import playerAIRoutes from "./routes/playerAI.routes";
import sproutRoutes
from "./routes/sprout.routes";
import deepseekRoutes
from "./routes/deepseek.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use(
  "/api/sprout",
  sproutRoutes
);
app.use(
  "/api/deepseek",
  deepseekRoutes
);
app.use(
  "/api/player",
  playerAIRoutes
);
app.use("/api/worlds", worldRoutes);
app.use("/api/missions", missionRoutes);
app.use(
  "/api/progress",
  progressRoutes
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "EcoQuest Backend Running 🚀"
  });
});

export default app;