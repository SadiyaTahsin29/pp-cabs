import nodemailer from "nodemailer";

const sendEmail = async (to, subject, html) => {
  try {
    // 🔥 DEBUG (temporary)
    console.log("EMAIL:", process.env.EMAIL_USER);
    console.log("PASS:", process.env.EMAIL_PASS);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html
    });

    console.log("📩 Email sent");

  } catch (err) {
    console.log("❌ EMAIL ERROR:", err);
    throw err;
  }
};

export default sendEmail;