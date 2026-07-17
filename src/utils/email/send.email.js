
import nodemailer from "nodemailer";
import {
  APPLICATION_NAME,
  EMAIL_PASS,
  EMAIL_USER,
} from "../../../config/config.service.js";

export const sendEmail = async ({
  to,
  cc,
  bcc,
  subject,
  html,
  attachments = [],
}) => {
  const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

  try {
    console.log("Sending email...");

    const info = await transporter.sendMail({
      from: `"${APPLICATION_NAME}" <${EMAIL_USER}>`,
      to,
      cc,
      bcc,
      subject,
      html,
      attachments,
    });

    console.log("Message sent:", info.messageId);
    return info;
  } catch (err) {
    console.error("Email Error:", err);
    throw err;
  }
};