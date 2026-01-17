import { contactSchema } from "../validators/contact.validator.js";
import { sendContactEmail } from "../services/email.service.js";

export async function sendMessage(req, res, next) {
  try {
    const data = contactSchema.parse(req.body);

    await sendContactEmail(data);

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    next(error);
  }
}
