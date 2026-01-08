import Contact from "../Models/contactSchema.js";
import { success } from "../utils/success.js";
import { CustomError } from "../utils/customError.js";
import { sendContactMailToAdmin, sendAutoReplyToUser } 
from "../services/mailService.js";

export const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  return success(res, "Contacts fetched successfully", contacts);
};

export const createContact = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    throw new CustomError("All fields are required", 400);
  }

  const contact = await Contact.create({ name, email, message });

  await sendContactMailToAdmin({ name, email, message });

  await sendAutoReplyToUser({ name, email });

  return success(res, "Message sent successfully", contact, 201);
};

export const deleteContact = async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);

  if (!contact) {
    throw new CustomError("Contact not found", 404);
  }

  return success(res, "Contact deleted successfully");
};
