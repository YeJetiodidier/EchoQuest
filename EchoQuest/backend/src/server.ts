import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { pool } from "./database/db";

const PORT = process.env.PORT || 5000;

pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error("❌ Database connection failed");
    console.error(err.message);
  });