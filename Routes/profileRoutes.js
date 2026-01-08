import express from "express";
import { getProfile, createProfile, updateProfile, deleteProfile } 
from "../Controllers/profileController.js";
import upload from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const profileRouter = express.Router();

profileRouter.get(
  "/get-profile",
  asyncHandler(getProfile)
);

profileRouter.post(
  "/create-profile",
  upload.single("profileImage"),
  asyncHandler(createProfile)
);

profileRouter.put(
  "/update-profile/:id",
  upload.single("profileImage"),
  asyncHandler(updateProfile)
);

profileRouter.delete(
  "/delete-profile/:id",
  asyncHandler(deleteProfile)
);

export default profileRouter;
