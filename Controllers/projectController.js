import Project from "../Models/projectSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getProjects = async (req, res) => {
  const projects = await Project.find();

  return success(res, "Projects fetched successfully", projects);
};

export const createProject = async (req, res) => {
  const { title, description, techStack, features,
    githubUrl, liveUrl, isFeatured, order,
  } = req.body;

  const project = await Project.create({ title, description,
    techStack, features, githubUrl, liveUrl,
    isFeatured, order,
  });

  return success(res, "Project created successfully", project, 201);
};

export const updateProject = async (req, res) => {
  const { title, description, techStack, features,
    githubUrl, liveUrl, isFeatured, order,
  } = req.body;

  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { title, description, techStack, features,
      githubUrl, liveUrl, isFeatured, order,
    },
    { new: true }
  );

  if (!project) {
    throw new CustomError("Project not found", 404);
  }

  return success(res, "Project updated successfully", project);
};

export const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);

  if (!project) {
    throw new CustomError("Project not found", 404);
  }

  return success(res, "Project deleted successfully");
};
