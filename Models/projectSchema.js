import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    techStack: {
      type: String,
      default: null
    },
    
    features: {
      type: String,
      default: null
    },

    githubUrl: String,
    liveUrl: String,

    projectImages: {
      type: String,
      default: null
    },

    isFeatured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
