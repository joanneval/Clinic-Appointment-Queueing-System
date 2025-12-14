import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

dotenv.config();      // load .env first
connectDB();          // call DB connection

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Clinic Appointment Queueing System running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
