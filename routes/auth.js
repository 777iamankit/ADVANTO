const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const jwt = require("jsonwebtoken");
const db = require("../db.js");

const JWT_SECRET = "mysecretkey";

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;



// 🟢 Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Validate inputs
    if (!name || name.length < 20 || name.length > 60) {
      return res.status(400).json({ error: "Name must be 20-60 characters long" });
    }
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Invalid email" });
    }
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        error:
          "Password must be 8-16 chars, contain 1 uppercase & 1 special character",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into DB
    const query =
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [name, email, hashedPassword, address, role], (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ error: "Email already exists" });
        }
        return res.status(500).json({ error: "Database error" });
      }
      res.status(201).json({ message: "User registered successfully" });
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});



// 🟢 Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0)
      return res.status(400).json({ error: "Invalid email or password" });

    const user = results[0];

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ error: "Invalid email or password" });

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({ message: "Login successful", token });
  });
});


const authMiddleware=require('../middleware/authMiddleware.js');
// Test protected route
router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "User verified successfully",
    user: req.user
  });
});



const roleMiddleware=require('../middleware/roleMiddleware.js');
// Test route for admin only
router.get("/admin-only", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin! You have access." });
});

// Test route for normal users only
router.get("/user-only", authMiddleware, roleMiddleware(["user"]), (req, res) => {
  res.json({ message: "Welcome User! You can submit ratings." });
});

// Test route for store owners only
router.get("/owner-only", authMiddleware, roleMiddleware(["owner"]), (req, res) => {
  res.json({ message: "Welcome Store Owner! You can view your store ratings." });
});

module.exports=router;