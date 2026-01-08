import express from "express";
import { getEducation, createEducation, updateEducation, deleteEducation } 
from "../Controllers/educationController.js";
import upload from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const educationRouter = express.Router();

educationRouter.get(
  "/get-education",
  asyncHandler(getEducation)
);

educationRouter.post(
  "/create-education",
  upload.single("collegeImage"),
  asyncHandler(createEducation)
);

educationRouter.put(
  "/update-education/:id",
  upload.single("collegeImage"),
  asyncHandler(updateEducation)
);

educationRouter.delete(
  "/delete-education/:id",
  asyncHandler(deleteEducation)
);

export default educationRouter;
