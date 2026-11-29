import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

router.post("/submit-contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      message,
    });

    const savedContact = await newContact.save();

    res.status(201).json({
      message: "Contact submitted successfully",
      contact: savedContact,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

router.get("/submit-contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({
      submissionDate: -1,
    });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

export default router;