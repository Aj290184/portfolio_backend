import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendContactMailToAdmin = async ({ name, email, message }) => {
  return transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Contact Message from ${name}`,
    html: `
      <h3>New Contact Message</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });
};

export const sendAutoReplyToUser = async ({ name, email }) => {
  return transporter.sendMail({
    from: `"Ajay Kumar" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Thanks for contacting me!",
    html: `
      <p>Hi ${name},</p>
      <p>Thanks for reaching out. I’ve received your message and will get back to you soon.</p>
      <p>Best regards,<br/>Ajay Kumar</p>
    `,
  });
};
