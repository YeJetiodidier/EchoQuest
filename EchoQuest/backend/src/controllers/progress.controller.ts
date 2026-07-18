import { Request, Response } from "express";
import {
  saveProgress,
  rewardPlayer
} from "../services/progress.service";

export const completeMission = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      playerId,
      missionId,
      score,
      stars
    } = req.body;

    await saveProgress(
      playerId,
      missionId,
      score,
      stars
    );

    await rewardPlayer(
      playerId,
      missionId
    );

    res.json({
      success: true,
      message: "Mission completed"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false
    });
  }
};