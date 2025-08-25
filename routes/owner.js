const express = require("express");
const router = express.Router();
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// 🟢 Get Store Details + Average Rating (Owner Only)
router.get("/my-store", authMiddleware, roleMiddleware(["owner"]), (req, res) => {
  const ownerId = req.user.id;

  const query = `
    SELECT s.id, s.name, s.address,
      (SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id) AS average_rating
    FROM stores s
    WHERE s.owner_id = ?
  `;

  db.query(query, [ownerId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) {
      return res.status(404).json({ error: "No store found for this owner" });
    }
    res.json(results[0]);
  });
});

// 🟢 Get Users Who Rated My Store (Owner Only)
router.get("/my-ratings", authMiddleware, roleMiddleware(["owner"]), (req, res) => {
  const ownerId = req.user.id;

  const query = `
    SELECT u.id, u.name, u.email, r.rating
    FROM ratings r
    JOIN users u ON r.user_id = u.id
    JOIN stores s ON r.store_id = s.id
    WHERE s.owner_id = ?
  `;

  db.query(query, [ownerId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

module.exports = router;
