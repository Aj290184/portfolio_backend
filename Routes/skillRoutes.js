import express from "express";
import { getSkills, createSkill, updateSkill, deleteSkill } 
from "../Controllers/skillController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const skillRouter = express.Router();

skillRouter.get(
  "/get-skill",
  asyncHandler(getSkills)
);

skillRouter.post(
  "/create-skill",
  asyncHandler(createSkill)
);

skillRouter.put(
  "/update-skill/:id",
  asyncHandler(updateSkill)
);

skillRouter.delete(
  "/delete-skill/:id",
  asyncHandler(deleteSkill)
);

export default skillRouter;
