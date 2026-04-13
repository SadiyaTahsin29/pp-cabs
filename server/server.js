import dotenv from "dotenv";
dotenv.config(); // 🔥 sabse pehle

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { createBooking } from "./controllers/bookingController.js";
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// route
app.post("/api/book", createBooking);

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("DB Error:", err));

// server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});