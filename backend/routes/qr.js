const express = require("express");
const router = express.Router();
const db = require("../db");
const generateHash = require("../utils/hash");

router.get("/generate", (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const rawData = today + "_SCHOOL_SECRET";
  const qrHash = generateHash(rawData);

  const qrUrl = `https://abdul-slimiest-juristically.ngrok-free.dev/mobile-scan?token=${qrHash}`;

  db.run("DELETE FROM daily_qr WHERE date = ?", [today], () => {
    db.run(
      "INSERT INTO daily_qr (qr_hash, date, expiry) VALUES (?, ?, ?)",
      [qrHash, today, new Date().toISOString()],
      () => res.json({ qrData: qrUrl })
    );
  });
});


module.exports = router;
