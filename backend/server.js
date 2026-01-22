const express = require("express");
const cors = require("cors");
const path = require("path");

const qrRoutes = require("./routes/qr");
const attendanceRoutes = require("./routes/attendance");
const authRoutes = require("./routes/auth");
const teacherRoutes = require("./routes/teachers");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// Routes
app.use("/qr", qrRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/auth", authRoutes);
app.use("/teachers", teacherRoutes);

// Home → Admin QR
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "admin.html"));
});

// Mobile QR page
app.get("/mobile-scan", (req, res) => {
  const token = req.query.token;

  if (!token) return res.send("❌ Invalid QR Code");

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Mobile Attendance</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Arial; padding:20px">
      <h2>📱 Mark Attendance</h2>

      <form method="POST" action="/attendance/mobile">
        <input type="hidden" name="qrHash" value="${token}" />

        <input type="email" name="email" placeholder="Email" required /><br><br>
        <input type="password" name="password" placeholder="Password" required /><br><br>

        <button type="submit">Mark Attendance</button>
      </form>
    </body>
    </html>
  `);
});

// Start server
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on http://localhost:3000");
});
