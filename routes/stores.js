const express = require("express");
const router = express.Router();
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// 🟢 View & Search Stores (User Only)
router.get("/", authMiddleware, roleMiddleware(["user"]), (req, res) => {
  const { name, address } = req.query; // search filters
  const userId = req.user.id;

  let query = `
    SELECT s.id, s.name, s.address,
      (SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id) AS overall_rating,
      (SELECT rating FROM ratings r WHERE r.store_id = s.id AND r.user_id = ?) AS user_rating
    FROM stores s
    WHERE 1=1
  `;
  const params = [userId];

  if (name) {
    query += " AND s.name LIKE ?";
    params.push(`%${name}%`);
  }
  if (address) {
    query += " AND s.address LIKE ?";
    params.push(`%${address}%`);
  }

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});





// 🟢 Submit or Update Rating (User Only)
router.post("/:storeId/rate", authMiddleware, roleMiddleware(["user"]), (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }

  // Check if user already rated this store
  const checkQuery = "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?";
  db.query(checkQuery, [userId, storeId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length > 0) {
      // Update existing rating
      const updateQuery = "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?";
      db.query(updateQuery, [rating, userId, storeId], (err2) => {
        if (err2) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Rating updated successfully" });
      });
    } else {
      // Insert new rating
      const insertQuery = "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)";
      db.query(insertQuery, [userId, storeId, rating], (err3) => {
        if (err3) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Rating submitted successfully" });
      });
    }
  });
});


// 🟢 Get All Ratings Submitted by Current User
router.get("/my-ratings", authMiddleware, roleMiddleware(["user"]), (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT s.name AS store_name, s.address, r.rating
    FROM ratings r
    JOIN stores s ON r.store_id = s.id
    WHERE r.user_id = ?
  `;

  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});


module.exports = router;
