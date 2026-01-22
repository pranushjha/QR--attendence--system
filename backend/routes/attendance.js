const express = require("express");
const router = express.Router();
const db = require("../db");
const CryptoJS = require("crypto-js");

// ================= MARK ATTENDANCE =================
router.post("/mark", (req, res) => {
  const { teacherId, qrHash } = req.body;
  const today = new Date().toISOString().split("T")[0];

  db.get(
    "SELECT * FROM daily_qr WHERE qr_hash=? AND date=?",
    [qrHash, today],
    (err, qr) => {
      if (!qr) return res.status(400).json({ msg: "Invalid QR" });

      db.get(
        "SELECT * FROM attendance WHERE teacher_id=? AND date=?",
        [teacherId, today],
        (err, record) => {
          if (record) return res.json({ msg: "Already Marked" });

          const time = new Date().toLocaleTimeString();

          db.run(
            "INSERT INTO attendance (teacher_id, date, time, status) VALUES (?, ?, ?, 'Present')",
            [teacherId, today, time],
            () => res.json({ msg: "Attendance Marked" })
          );
        }
      );
    }
  );
});

// ================= ADMIN: VIEW ATTENDANCE =================
router.get("/list", (req, res) => {
  db.all(
    `
    SELECT 
      t.name AS teacher_name,
      a.date,
      a.time,
      a.status
    FROM attendance a
    JOIN teachers t ON t.id = a.teacher_id
    ORDER BY a.date DESC
    `,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ msg: "DB error" });
      res.json(rows);
    }
  );
});

module.exports = router;
