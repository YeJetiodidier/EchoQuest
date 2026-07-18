import { pool } from "../database/db";

export const getAllMissions = async () => {
  const result = await pool.query(`
      SELECT *
      FROM missions
      ORDER BY id
  `);

  return result.rows;
};