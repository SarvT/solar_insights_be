import mongoose from "mongoose";

const GenerationSchema = new mongoose.Schema({
  plantName: String,
  date: String,
  prospectiveGen: Number,
  actualGen: Number,
  percentGen: Number,
  lowGenReason: String,
  lastUpdateSource: String,
}, { timestamps: true });

export default mongoose.model("Generations", GenerationSchema);
