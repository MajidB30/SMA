import pkg from "pg";
const { Pool } = pkg;
import env from "dotenv";

env.config();


export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: "Smasco",
  password: process.env.DB_PASSWORD,
  port: process.env.PORT,
});


export default pool; 