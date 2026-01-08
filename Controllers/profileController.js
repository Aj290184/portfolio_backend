import Profile from "../Models/profileSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getProfile = async (req, res) => {
  const profile = await Profile.findOne();

  if (!profile) {
    throw new CustomError("Profile not found", 404);
  }

  return success(res, "Profile fetched successfully", profile);
};

export const createProfile = async (req, res) => {
  const { name, headline, bio, location, resumeUrl, socials } = req.body;

  const existingProfile = await Profile.findOne();
  if (existingProfile) {
    throw new CustomError(
      "Profile already exists. Use update instead.",
      400
    );
  }

  const profileImage = req.file ? req.file.path : null;

  const profile = await Profile.create({
    name, headline, bio, location, resumeUrl,
    socials,
    profileImage,
  });

  return success(res, "Profile created successfully", profile, 201);
};

export const updateProfile = async (req, res) => {
  const { name, headline, bio, location, resumeUrl, socials } = req.body;

  const updateData = { name, headline, bio,
    location, resumeUrl, socials,
  };

  if (req.file) {
    updateData.profileImage = req.file.path;
  }

  const profile = await Profile.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  if (!profile) {
    throw new CustomError("Profile not found", 404);
  }

  return success(res, "Profile updated successfully", profile);
};

export const deleteProfile = async (req, res) => {
  const profile = await Profile.findByIdAndDelete(req.params.id);

  if (!profile) {
    throw new CustomError("Profile not found", 404);
  }

  return success(res, "Profile deleted successfully");
};
