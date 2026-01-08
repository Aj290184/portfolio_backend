import Skill from "../Models/skillSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getSkills = async (req, res) => {
  const skills = await Skill.find();

  return success(res, "Skills fetched successfully", skills);
};

export const createSkill = async (req, res) => {
  const { name, level, category, icon } = req.body;

  const skill = await Skill.create({
    name, level, category, icon,
  });

  return success(res, "Skill created successfully", skill, 201);
};

export const updateSkill = async (req, res) => {
  const { name, level, category, icon } = req.body;

  const skill = await Skill.findByIdAndUpdate(
    req.params.id,
    { name, level, category, icon },
    { new: true }
  );

  if (!skill) {
    throw new CustomError("Skill not found", 404);
  }

  return success(res, "Skill updated successfully", skill);
};

export const deleteSkill = async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);

  if (!skill) {
    throw new CustomError("Skill not found", 404);
  }

  return success(res, "Skill deleted successfully");
};
