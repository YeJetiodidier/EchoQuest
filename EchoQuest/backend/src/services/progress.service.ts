import { pool } from "../database/db";

export const saveProgress = async (
  playerId: string,
  missionId: number,
  score: number,
  stars: number
) => {

  await pool.query(
    `
    INSERT INTO progress
    (player_id, mission_id, completed, score, stars)
    VALUES
    ($1,$2,true,$3,$4)
    `,
    [playerId, missionId, score, stars]
  );

  return true;
};

export const rewardPlayer = async (
  playerId: string,
  missionId: number
) => {

  const reward = await pool.query(
    `
      SELECT
      xp_reward,
      coin_reward
      FROM missions
      WHERE id=$1
    `,
    [missionId]
  );

  const mission = reward.rows[0];

  await pool.query(
    `
      UPDATE players
      SET

      xp = xp + $1,
      coins = coins + $2

      WHERE id=$3
    `,
    [
      mission.xp_reward,
      mission.coin_reward,
      playerId
    ]
  );
};