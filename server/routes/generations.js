import express from "express";
import Generations from "../models/Generations.js";

const router = express.Router();

// Save or update generation
router.post("/", async (req, res) => {
  console.log("POST RECEIVED:", req.body);
  const { plantName, date } = req.body;

  const record = await Generations.findOneAndUpdate(
    { plantName, date },
    req.body,
    { upsert: true, new: true }
  );

  res.json(record);
});

// Get today's data
// router.get("/:date", async (req, res) => {
//   const data = await Generation.find({ date: req.params.date });
//   res.json(data);
// });
router.get("/:date", async (req, res) => {
  console.log("GET HIT WITH DATE:", req.params.date);

  const data = await Generations.find({ date: req.params.date });
  res.json(data);
});


export default router;
