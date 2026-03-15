import nodemailer from "nodemailer";

export async function sendContactEmail(data: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: "kasturishahapurkar25@gmail.com",
    subject: "Someone trying to reach you from Portfolio",
    html: `
      <h2>Contact ${data.subject}</h2>

      <p><b>First Name:</b> ${data.first_name}</p>
      <p><b>Last Name:</b> ${data.last_name}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Phone:</b> ${data.phone}</p>
      <p><b>Message:</b> ${data.message}</p>


      <br/>

      <p>This message was sent from your portfolio contact form.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}
