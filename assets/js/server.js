import { createTransport } from "nodemailer";

// Configuration du transporteur SMTP
const transporter = createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true pour port 465
  auth: {
    user: "fvuadiambo@gmail.com",
    pass: "mot-de-passe-application"
  }
});

// Options de l’email
const mailOptions = {
  from: "fvuadiambo@gmail.com",
  to: "mathos91220@mail.com",
  subject: "Test Nodemailer",
  text: "Hello, ceci est un email envoyé avec Nodemailer 🚀",
  html: "<h1>Hello 👋</h1><p>Ceci est un email en <b>HTML</b></p>"
};

// Envoi du mail
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log("Erreur :", error);
  }
  console.log("Email envoyé :", info.response);
});
