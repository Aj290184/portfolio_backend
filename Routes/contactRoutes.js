import express from "express";
import { getContacts, createContact, deleteContact } 
from "../Controllers/contactController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const contactRouter = express.Router();

contactRouter.get(
  "/get-contacts",
  asyncHandler(getContacts)
);

contactRouter.post(
  "/create-contact",
  asyncHandler(createContact)
);

contactRouter.delete(
  "/delete-contact/:id",
  asyncHandler(deleteContact)
);

export default contactRouter;
