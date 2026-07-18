import { Request, Response } from "express";
import { getAllWorlds } from "../services/world.service";

export const fetchWorlds = async (
  req: Request,
  res: Response
) => {
  try {
    const worlds = await getAllWorlds();

    res.json({
      success: true,
      data: worlds,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch worlds",
    });
  }
};