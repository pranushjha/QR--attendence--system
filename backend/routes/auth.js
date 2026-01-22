const express = require("express");
const router = express.Router();

// simple admin check (for now)
router.use((req, res, next) => {
  const adminKey = req.headers["x-admin-key"];

  if (adminKey !== "SECRET_ADMIN_KEY") {
    return res.status(403).json({ msg: "Unauthorized" });
  }

  next();
});

module.exports = router;
