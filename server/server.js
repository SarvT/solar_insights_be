import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// app.use("/", (req, res)=>{
//   res.send("Hello!")
// })

import generationRoutes from "./routes/generations.js";
app.use("/api/generation", generationRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
