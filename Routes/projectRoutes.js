import express from "express";
import { getProjects, createProject, updateProject, deleteProject } 
from "../Controllers/projectController.js";
import upload from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const projectRouter = express.Router();

projectRouter.get(
  "/get-project",
  asyncHandler(getProjects)
);

projectRouter.post(
  "/create-project",
  upload.single("projectImages"),
  asyncHandler(createProject)
);

projectRouter.put(
  "/update-project/:id",
  upload.single("projectImages"),
  asyncHandler(updateProject)
);

projectRouter.delete(
  "/delete-project/:id",
  asyncHandler(deleteProject)
);

export default projectRouter;
