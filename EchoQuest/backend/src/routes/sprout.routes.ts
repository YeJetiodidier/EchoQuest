import { Router } from "express";
import sproutBrain from "../services/ai/brain/sproutBrain.service";

const router = Router();

router.post(
  "/test",
  async (req, res) => {

    const result =
      await sproutBrain.processEvent(
        req.body
      );

    res.json({
      success: true,
      data: result
    });

  }
);

export default router;