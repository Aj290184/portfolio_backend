import express from "express";
import { getExperiences, createExperience, updateExperience, deleteExperience } 
from "../Controllers/experienceController.js";
import upload from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const experienceRouter = express.Router();

experienceRouter.get(
  "/get-experience",
  asyncHandler(getExperiences)
);

experienceRouter.post(
  "/create-experience",
  upload.single("experienceImage"),
  asyncHandler(createExperience)
);

experienceRouter.put(
  "/update-experience/:id",
  upload.single("experienceImage"),
  asyncHandler(updateExperience)
);

experienceRouter.delete(
  "/delete-experience/:id",
  asyncHandler(deleteExperience)
);

export default experienceRouter;
