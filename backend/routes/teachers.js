const express = require("express");
const router = express.Router();
const db = require("../db");
const CryptoJS = require("crypto-js");

// ➕ ADD TEACHER
router.post("/add", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: "All fields required" });
  }

  const hashedPassword = CryptoJS.SHA256(password).toString();

  db.run(
    "INSERT INTO teachers (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
    function (err) {
      if (err) {
        return res.status(500).json({ msg: "Email already exists" });
      }
      res.json({ msg: "Teacher added", id: this.lastID });
    }
  );
});

// 📋 LIST TEACHERS
router.get("/list", (req, res) => {
  db.all(
    "SELECT id, name, email FROM teachers ORDER BY id DESC",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ msg: "DB error" });
      }
      res.json(rows);
    }
  );
});

// ❌ DELETE TEACHER
router.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM teachers WHERE id = ?", [id], err => {
    if (err) {
      return res.status(500).json({ msg: "Delete failed" });
    }
    res.json({ msg: "Teacher deleted" });
  });
});

module.exports = router;
