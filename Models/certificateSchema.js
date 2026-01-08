import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    issuer: String,
    issueDate: Date,

    certificateImage: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);
