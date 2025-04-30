const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5001;
const multer = require("multer");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
const authRoutes = require("./auth");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("like-post", ({ postId, likes }) => {
    console.log(`Post ${postId} liked, total likes: ${likes}`);
    socket.broadcast.emit("post-liked", { postId, likes }); // send to all other clients
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
app.use("/auth", authRoutes);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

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
app.post("/api/posts", upload.single("image"), (req, res) => {
  const newPost = {
    heading: req.body.heading,
    image: req.file ? `/uploads/${req.file.filename}` : "",
    content: req.body.content,
    publishedAt: req.body.publishedAt,
    likes: Number(req.body.likes) || 0,
  };
  // automatic id generation
  fs.readFile("posts.json", "utf-8", (err, data) => {
    const posts = err ? [] : JSON.parse(data || "[]");

    const newId =
      posts.length > 0 ? Math.max(...posts.map((p) => p.id || 0)) + 1 : 1;
    const postWithId = { id: newId, ...newPost };

    posts.push(postWithId);

    fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing post");
      res.status(201).json(postWithId);
    });
  });
});

app.get("/api/posts/:id", (req, res) => {
  const postId = Number(req.params.id);

  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading posts");
    const posts = JSON.parse(data || "[]");

    const post = posts.find((p) => p.id === postId);
    if (post) {
      res.json(post);
    } else {
      res.status(404).send("Post not found");
    }
  });
});

app.put("/api/posts/:id/likes", (req, res) => {
  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error incresing the number of likes");
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http"//localhost:${PORT}`);
});
