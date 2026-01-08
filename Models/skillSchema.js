import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    level: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      enum: ["frontend", "backend", "database", "devops", "tools"],
      required: true
    },
    icon: String
  },
  { timestamps: true }
);

export default mongoose.model("Skill", skillSchema);
