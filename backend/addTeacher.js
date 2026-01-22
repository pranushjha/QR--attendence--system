const db = require("./db");
const CryptoJS = require("crypto-js");

const password = CryptoJS.SHA256("1234").toString();

db.run(
  "INSERT INTO teachers (name, email, password) VALUES (?, ?, ?)",
  ["Test Teacher", "teacher@test.com", password],
  function () {
    console.log("Teacher added with ID:", this.lastID);
  }
);
