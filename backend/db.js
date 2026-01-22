const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "qr_attendance.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("DB Error:", err.message);
  } else {
    console.log("SQLite Connected");
  }
});

// Create tables automatically
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS daily_qr (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      qr_hash TEXT,
      date TEXT,
      expiry TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      teacher_id INTEGER,
      date TEXT,
      time TEXT,
      status TEXT
    )
  `);
});

module.exports = db;
