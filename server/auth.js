const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();

require("dotenv").config();
const SECRET = process.env.JWT_SECRET || "dev-secret";

const USERS_FILE = "./users.json";

router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const users = fs.existsSync(USERS_FILE)
    ? JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"))
    : [];
  users.push({ username, password: hashed });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.status(201).send("User registered");
});

router.post("/login", async (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;
  const users = fs.existsSync(USERS_FILE)
    ? JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"))
    : [];
  const user = users.find((u) => u.username === username);

  if (!user) return res.status(401).send("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).send("Invalid credentials");

  const token = jwt.sign({ username }, SECRET);
  res.json({ token });
});

function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send("No token");

  const token = auth.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).send("Invalid token");
  }
}

router.get("/protected", authenticate, (req, res) => {
  res.send(`Hello ${req.user.username}, you are authenticated`);
});

module.exports = router;
