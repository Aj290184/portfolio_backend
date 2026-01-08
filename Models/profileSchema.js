import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    headline: {
      type: String,
      trim: true
    },
    
    bio: {
      type: String,
      trim: true },
    location: String,
    resumeUrl: String,

    profileImage: {
      type: String,
      default: null
    },

    socials: {
      github: String,
      linkedin: String,
      twitter: String,
      email: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);
