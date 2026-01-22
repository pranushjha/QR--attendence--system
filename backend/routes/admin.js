const express = require("express");
const router = express.Router();
const db = require("../db");
const CryptoJS = require("crypto-js");

// Add teacher
router.post("/add-teacher", (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = CryptoJS.SHA256(password).toString();

  db.run(
    "INSERT INTO teachers (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
    function (err) {
      if (err) {
        return res.status(400).json({ msg: "Teacher already exists" });
      }
      res.json({ msg: "Teacher added", id: this.lastID });
    }
  );
});

// Get all teachers
router.get("/teachers", (req, res) => {
  db.all("SELECT id, name, email FROM teachers", [], (err, rows) => {
    res.json(rows);
  });
});

// Delete teacher
router.delete("/teacher/:id", (req, res) => {
  db.run(
    "DELETE FROM teachers WHERE id=?",
    [req.params.id],
    () => res.json({ msg: "Teacher deleted" })
  );
});

module.exports = router;
