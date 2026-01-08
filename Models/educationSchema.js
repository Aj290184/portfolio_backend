import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: true
    },
    degree: String,
    field: String,
    startYear: Number,
    endYear: Number,
    score: String,

    collegeImage: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Education", educationSchema);
