import Experience from "../Models/experienceSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getExperiences = async (req, res) => {
  const experiences = await Experience.find();

  return success(res, "Experiences fetched successfully", experiences);
};

export const createExperience = async (req, res) => {
  const { company, role, description, startDate, endDate,
    isCurrent,
  } = req.body;

  const experienceImage = req.file ? req.file.path : null;

  const experience = await Experience.create({
    company, role, description,
    startDate, endDate, isCurrent,
    experienceImage,
  });

  return success(res, "Experience created successfully", experience, 201);
};

export const updateExperience = async (req, res) => {
  const { company, role, description, startDate, endDate,
    isCurrent,
  } = req.body;

  const updateData = {
    company,
    role,
    description,
    startDate,
    endDate,
    isCurrent,
  };

  if (req.file) {
    updateData.experienceImage = req.file.path;
  }

  const experience = await Experience.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  if (!experience) {
    throw new CustomError("Experience not found", 404);
  }

  return success(res, "Experience updated successfully", experience);
};

export const deleteExperience = async (req, res) => {
  const experience = await Experience.findByIdAndDelete(req.params.id);

  if (!experience) {
    throw new CustomError("Experience not found", 404);
  }

  return success(res, "Experience deleted successfully");
};
