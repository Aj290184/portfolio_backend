import Certificate from "../Models/certificateSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";

export const getCertificates = async (req, res) => {
  const certificates = await Certificate.find();

  if (!certificates.length) {
    throw new CustomError("No certificates found", 404);
  }

  return success(res, "Certificates fetched successfully", certificates);
};

export const createCertificate = async (req, res) => {
  const { title, issuer, issueDate } = req.body;

  if (!title || !issuer || !issueDate) {
    throw new CustomError("All fields are required", 400);
  }

  const certificateImage = req.file ? req.file.path : null;

  const certificate = await Certificate.create({
    title, issuer,
    issueDate,
    certificateImage,
  });

  return success(res, "Certificate created successfully", certificate, 201);
};

export const updateCertificate = async (req, res) => {
  const { title, issuer, issueDate } = req.body;

  const certificate = await Certificate.findById(req.params.id);

  if (!certificate) {
    throw new CustomError("Certificate not found", 404);
  }

  certificate.title = title ?? certificate.title;
  certificate.issuer = issuer ?? certificate.issuer;
  certificate.issueDate = issueDate ?? certificate.issueDate;

  if (req.file) {
    certificate.certificateImage = req.file.path;
  }

  await certificate.save();

  return success(res, "Certificate updated successfully", certificate);
};

export const deleteCertificate = async (req, res) => {
  const certificate = await Certificate.findById(req.params.id);

  if (!certificate) {
    throw new CustomError("Certificate not found", 404);
  }

  await certificate.deleteOne();

  return success(res, "Certificate deleted successfully");
};
