import { Request, Response } from "express";
import { analyzePlayer }
from "../services/ai/playerAnalysis.service";

export const analyzePlayerController =
async (
  req: Request,
  res: Response
) => {

  try {

    const result =
      await analyzePlayer(req.body);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false
    });
  }
};