import { pool } from "../database/db";

export const getAllWorlds = async () => {
  const result = await pool.query(
    `
      SELECT *
      FROM worlds
      ORDER BY id
    `
  );

  return result.rows;
};