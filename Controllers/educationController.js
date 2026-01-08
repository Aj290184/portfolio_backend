import Education from "../Models/educationSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getEducation = async (req, res) => {
  const education = await Education.find();

  return success(res, "Education fetched successfully", education);
};

export const createEducation = async (req, res) => {
  const { institution, degree, field,
    startYear, endYear, score,
  } = req.body;

  const collegeImage = req.file ? req.file.path : null;

  const education = await Education.create({
    institution, degree, field, startYear, endYear,
    score, collegeImage,
  });

  return success(res, "Education created successfully", education, 201);
};

export const updateEducation = async (req, res) => {
  const { institution, degree, field, startYear,
    endYear, score,
  } = req.body;

  const updateData = { institution, degree, field,
    startYear, endYear,
    score,
  };

  if (req.file) {
    updateData.collegeImage = req.file.path;
  }

  const education = await Education.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  if (!education) {
    throw new CustomError("Education not found", 404);
  }

  return success(res, "Education updated successfully", education);
};

export const deleteEducation = async (req, res) => {
  const education = await Education.findByIdAndDelete(req.params.id);

  if (!education) {
    throw new CustomError("Education not found", 404);
  }

  return success(res, "Education deleted successfully");
};
