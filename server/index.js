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
    methods: ["GET", "POST", "PUT"],
  },
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("like-post", ({ postId }) => {
    console.log(`Received like for post ${postId}`);

    fs.readFile("posts.json", "utf-8", (err, data) => {
      if (err) {
        console.error("Error reading posts:", err);
        return;
      }

      let posts;
      try {
        posts = JSON.parse(data);
      } catch (parseErr) {
        console.error("Error parsing posts.json:", parseErr);
        return;
      }

      const index = posts.findIndex((p) => Number(p.id) === Number(postId));
      if (index === -1) {
        console.error("Post not found:", postId);
        return;
      }

      posts[index].likes = (posts[index].likes || 0) + 1;
      const updatedLikes = posts[index].likes;

      fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (writeErr) => {
        if (writeErr) {
          console.error("Error writing updated posts.json:", writeErr);
        } else {
          console.log(`Updated likes for post ${postId} to ${updatedLikes}`);

          io.emit("post-liked", { postId, likes: updatedLikes });
        }
      });
    });
  });
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
app.use("/auth", authRoutes);

app.get("/test-update", (req, res) => {
  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Read failed");

    const posts = JSON.parse(data || "[]");
    if (posts.length > 0) {
      posts[0].likes += 1;
    }

    fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (err) => {
      if (err) return res.status(500).send("Write failed");
      res.send("Updated likes for first post");
    });
  });
});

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

app.delete("/api/posts/:id", (req, res) => {
  const postId = Number(req.params.id);

  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading posts");
    let posts = JSON.parse(data || "[]");
    const filteredPosts = posts.filter((post) => post.id !== postId);

    fs.writeFile(
      "posts.json",
      JSON.stringify(filteredPosts, null, 2),
      (err) => {
        if (err) return res.status(500).send("Failed to delete post");
        res.sendStatus(204);
      }
    );
  });
});

app.put("/api/posts/:id", upload.single("image"), (req, res) => {
  const postId = Number(req.params.id);

  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading posts");

    let posts = JSON.parse(data || "[]");
    const index = posts.findIndex((p) => p.id === postId);
    if (index === -1) return res.status(404).send("Post not found");

    posts[index].heading = req.body.heading || posts[index].heading;
    posts[index].content = req.body.content || posts[index].content;
    if (req.file) {
      posts[index].image = `/uploads/${req.file.filename}`;
    }

    fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing updated post");
      res.json({ success: true, updatedPost: posts[index] });
    });
  });
});

app.put("/api/posts/:id/likes", (req, res) => {
  const postId = Number(req.params.id);
  const newLikes = req.body.likes;

  fs.readFile("posts.json", "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading posts");

    let posts = JSON.parse(data || "[]");
    const index = posts.findIndex((p) => p.id === postId);

    if (index === -1) return res.status(404).send("Post not found");

    posts[index].likes = newLikes;

    fs.writeFile("posts.json", JSON.stringify(posts, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing updated likes");
      res.json({ success: true, updatedPost: posts[index] });
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
