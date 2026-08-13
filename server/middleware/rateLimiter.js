import rateLimit from "express-rate-limit";

// Limits each IP to 10 contact-form submissions per 15 minutes.
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests. Please try again later." },
});
