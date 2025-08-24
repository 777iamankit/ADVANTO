const express = require("express");
const router = express.Router();
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const bcrypt = require("bcrypt");

// 🟢 Add Store (Admin Only)
router.post("/stores/add", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  const { name, email, address, owner_id } = req.body;

  if (!name || !email || !address || !owner_id) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query =
    "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)";
  db.query(query, [name, email, address, owner_id], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "Store email already exists" });
      }
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Store added successfully" });
  });
});

// 🟢 Add User (Admin Only)
router.post("/users/add", authMiddleware, roleMiddleware(["admin"]), async (req, res) => {
  const { name, email, password, address, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const query =
    "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)";
  db.query(query, [name, email, hashedPassword, address, role], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "Email already exists" });
      }
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "User added successfully" });
  });
});

// 🟢 Dashboard (Admin Only)
router.get("/dashboard", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  const stats = {};

  const usersQuery = "SELECT COUNT(*) AS totalUsers FROM users";
  const storesQuery = "SELECT COUNT(*) AS totalStores FROM stores";
  const ratingsQuery = "SELECT COUNT(*) AS totalRatings FROM ratings";

  db.query(usersQuery, (err, usersResult) => {
    if (err) return res.status(500).json({ error: "Database error" });

    stats.totalUsers = usersResult[0].totalUsers;

    db.query(storesQuery, (err, storesResult) => {
      if (err) return res.status(500).json({ error: "Database error" });

      stats.totalStores = storesResult[0].totalStores;

      db.query(ratingsQuery, (err, ratingsResult) => {
        if (err) return res.status(500).json({ error: "Database error" });

        stats.totalRatings = ratingsResult[0].totalRatings;

        res.json(stats);
      });
    });
  });
});

module.exports = router;
