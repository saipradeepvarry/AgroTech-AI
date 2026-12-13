import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import customerdata from "./modules/Customer.js";

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

let cachedPromise = null;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGO_URI, { bufferCommands: false })
      .then((conn) => {
        console.log("Connected to MongoDB");
        return conn;
      })
      .catch((err) => {
        cachedPromise = null;
        console.error("Database connection error:", err);
        throw err;
      });
  }
  return cachedPromise;
}

if (!process.env.VERCEL) {
  connectDB().catch(() => {});
}

const PORT = process.env.PORT || 5001;
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Listening on localhost:${PORT}`);
  });
}

function createEmailTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("EMAIL_USER and EMAIL_PASS environment variables are required.");
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

app.get("/", (req, res) => {
  res.send("Hello World!");
});

//Admin Signup

app.post("/signup", async (req, res, next) => {
  console.log(req.body);
  const { username, email, password, phone } = req.body;
  let users;
  try {
    await connectDB();
    users = await customerdata.findOne({ email: email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error during signup" });
  }

  if (!users) {
    const stud = new customerdata({
      username,
      email,
      password,
      phone,
    });
    await stud.save();

    const emailBody = ` 
      <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     
    <style>
        /* Add your styles here */
        body {
          font-family: 'Arial', sans-serif;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
        }
        .header {
          background-color: #4CAF50;
          color: #fff;
          padding: 15px;
          text-align: center;
        }
        .content {
          padding: 20px;
        }
        .footer {
          background-color: #f4f4f4;
          padding: 10px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Registration Successful</h2>
        </div>
        <div class="content">
          <p>Hello ${username},</p>
          <p>Congratulations! Your registration was successful.</p>
          <p>Your account has been created with the following details:</p>
          <ul>
            <li>Email: ${email}</li>
            <li>Phone no:${phone}</li>
          </ul>
          <p>Thank you for joining our community.</p>
        </div>
        <div class="footer">
          <p>© 2024 manojkumar. All rights reserved.</p>
        </div>
      </div>
    </body>
  </html>
       `;

    var mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Registration Successful",
      html: emailBody,
    };

    try {
      const transporter = createEmailTransporter();
      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent: " + info.response);
    } catch (error) {
      console.log("Signup email error:", error);
    }
    return res.send({ msg: "Account registered successfully" });
  } else {
    return res.status(200).json({ msg: "email exists!.." });
  }
});

// Admin LOGIN

app.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  let users;
  try {
    await connectDB();
    users = await customerdata.findOne({ email: email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error during login" });
  }
  console.log(users);
  if (!users) {
    return res.status(200).json({ msg: "Not registered" });
  } else {
    if (users.password === password) {
      return res.status(200).json({ msg: "login successful", email: users });
    } else {
      return res.status(200).json({ msg: "password incorrect" });
    }
  }
});

//Password change

app.put("/forgot", async (req, res, next) => {
  console.log(req.body.formDataF);
  const { email, password, confirmpassword } = req.body.formDataF;
  let users;
  let stud;
  try {
    await connectDB();
    users = await customerdata.findOne({ email: email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error during password reset" });
  }
  console.log(users);
  if (!users) {
    return res.status(200).json({ msg: "email incorrect" });
  } else if (password != confirmpassword) {
    return res.status(200).json({ msg: "please enter correct password" });
  } else {
    stud = await customerdata.findByIdAndUpdate(users._id, {
      email,
      password,
    });
    return res.status(200).json({ msg: "password updated successfully" });
  }
});

// Email Notification Endpoint
app.post("/api/send-email", async (req, res) => {
  const { to, subject, body } = req.body;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    text: body,
  };

  try {
    const transporter = createEmailTransporter();
    await transporter.sendMail(mailOptions);
    res.status(200).json({ msg: "Email sent successfully" });
  } catch (error) {
    console.error("Email API Error:", error);
    res.status(500).json({ msg: "Failed to send email", error: error.message });
  }
});

// Soil Testing Centers API
app.post("/api/find-labs", async (req, res) => {
  const { location } = req.body;
  console.log("Searching for labs in:", location);
  
  // Real-world fallback/mock data for demonstration if primary API is down
  // In a real app, this would query a database or external GIS API
  const labs = [
    { name: "Telangana State Soil Testing Lab", latitude: 17.4045, longitude: 78.4727, link: "https://www.google.com/maps/search/Soil+Testing+Lab+Hyderabad" },
    { name: "ICAR-IIRR Soil Analysis Unit", latitude: 17.4837, longitude: 78.3151, link: "https://www.google.com/maps/search/IIRR+Hyderabad" },
    { name: "PJTSAU Central Instrument Lab", latitude: 17.3241, longitude: 78.4069, link: "https://www.google.com/maps/search/PJTSAU+Hyderabad" },
    { name: "Andhra Pradesh Soil Quality Hub", latitude: 16.5062, longitude: 80.6480, link: "https://www.google.com/maps/search/Soil+Testing+Vijayawada" },
    { name: "Maharashtra Agri-Tech Center", latitude: 18.5204, longitude: 73.8567, link: "https://www.google.com/maps/search/Soil+Testing+Pune" }
  ];

  const filteredLabs = labs.filter(lab => 
    lab.name.toLowerCase().includes(location.toLowerCase()) || 
    lab.link.toLowerCase().includes(location.toLowerCase())
  );

  if (filteredLabs.length > 0) {
    res.json(filteredLabs);
  } else {
    // Return all if no direct match, or a subset
    res.json(labs.slice(0, 3));
  }
});

// ChatBot API
app.post("/chatbot", async (req, res) => {
  const { prompt } = req.body;
  try {
    // For local development, we can use a direct call or a simulated response
    // If we want real Gemini in the backend, we'd need the API key here too.
    // For now, let's provide a helpful response that confirms the local connection.
    res.json({ response: `I am your local AgroTech Assistant. You asked: "${prompt}". I'm currently being integrated with the local Gemini model for offline support!` });
  } catch (error) {
    res.status(500).json({ error: "Chatbot error" });
  }
});

export default app;
