const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require('cors');  // CORS middleware
require("dotenv").config();  // Load environment variables

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());  // Enable CORS for all origins
app.use(bodyParser.json());  // Parse incoming JSON requests

// Nodemailer Setup using environment variables
const transporter = nodemailer.createTransport({
  service: "gmail",  
  auth: {
    user: process.env.EMAIL_USER,  // Email from .env
    pass: process.env.EMAIL_PASS,  // Password from .env
  },
});

// Contact form submission route
app.post("/contact", (req, res) => {
  const { fullName, email, contact, description } = req.body;

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,  
    subject: "New Contact Form Submission",
    text: `Name: ${fullName}\nEmail: ${email}\nContact: ${contact}\nDescription:${description}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Error:", error);  // Log error
      return res.status(500).json({ message: "Error in sending email", error });
    }
    console.log("Email sent:", info.response);
    return res.status(200).json({ message: "Email sent successfully!" });
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});