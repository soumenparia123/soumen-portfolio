import { insertContactMessage } from "../models/contactModel.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(req, res) {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }
  if (
    name.length > 120 ||
    email.length > 180 ||
    subject.length > 200 ||
    message.length > 5000
  ) {
    return res.status(400).json({ message: "One or more fields are too long." });
  }

  try {
    const id = await insertContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    return res.status(201).json({ message: "Message received.", id });
  } catch (err) {
    console.error("Failed to save contact message:", err.message);
    return res
      .status(500)
      .json({ message: "Something went wrong while sending your message." });
  }
}
