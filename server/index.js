const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5001;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);
app.use(bodyParser.json());

app.get("/api/posts", (req, res) => {
  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading posts");
    const posts = JSON.parse(data || "[]");
    res.json(posts);
  });
});
app.get("/", (req, res) => {
  res.send("Server is working!");
});
app.post("/api/posts", (req, res) => {
  const newPost = req.body;

  fs.readFile("posts.json", "utf-8", (err, data) => {
    const posts = err ? [] : JSON.parse(data || "[]");
    posts.push(newPost);

    fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing post");
      res.status(201).send("Post saved");
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
