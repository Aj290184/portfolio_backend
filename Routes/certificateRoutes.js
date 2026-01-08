import express from "express";
import { getCertificates, createCertificate, updateCertificate, deleteCertificate } 
from "../Controllers/certificateController.js";
import upload from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const certificateRouter = express.Router();

certificateRouter.get(
  "/get-certificate",
  asyncHandler(getCertificates)
);

certificateRouter.post(
  "/create-certificate",
  upload.single("certificateImage"),
  asyncHandler(createCertificate)
);

certificateRouter.put(
  "/update-certificate/:id",
  upload.single("certificateImage"),
  asyncHandler(updateCertificate)
);

certificateRouter.delete(
  "/delete-certificate/:id",
  asyncHandler(deleteCertificate)
);

export default certificateRouter;
