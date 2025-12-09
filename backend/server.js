import express from "express";
import cors from "cors";
import { pool } from "./config/db.js";
import Employee from "./models/Employee.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/employee',employeeRoutes) 

app.get("/test", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.send(result.rows);
});

app.listen(5000, async () => {
  
  
  console.log("Server running on 5000")
  await Employee.createTable();
  await Employee.alterTable();
});
