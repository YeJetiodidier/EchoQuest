import { Request, Response } from "express";
import { getAllMissions } from "../services/mission.service";

export const fetchMissions = async (
  req: Request,
  res: Response
) => {
  try {
    const missions = await getAllMissions();

    res.json({
      success: true,
      data: missions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch missions",
    });
  }
};