import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true
    },
    description: String,
    startDate: Date,
    endDate: Date,
    isCurrent: {
      type: Boolean,
      default: false
    },

    experienceImage: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Experience", experienceSchema);
