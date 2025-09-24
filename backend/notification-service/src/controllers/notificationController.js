import transporter from "../config/mailer.js";

export const sendEmailNotification = async (req, res, next) => {
  try {
    const { to, subject, text } = req.body;

    if (!to || !subject || !text) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to,
      subject,
      text,
    });

    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (err) {
    next(err);
  }
};
