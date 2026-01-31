import express from "express";
import Blog from "../models/blog.js";
import auth from "../middleware/auth.js";
import upload from "../config/multer.js";

const router = express.Router();

/* CREATE */
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const blog = new Blog({
      title: req.body.title,
      content: req.body.content,
      image: req.file?.path || "",
      author: req.user.id,
      likes: 0,
      likedUsers: []
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: "Failed to publish blog" });
  }
});

/* GET ALL */
router.get("/", async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

/* GET ONE */
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: "Not found" });
  res.json(blog);
});

/* UPDATE */
router.put("/:id", auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ message: "Not found" });
    if (blog.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    blog.title = req.body.title;
    blog.content = req.body.content;

    await blog.save();
    res.json(blog);
  } catch {
    res.status(500).json({ message: "Update failed" });
  }
});

/* DELETE */
router.delete("/:id", auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ message: "Not found" });
    if (blog.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await blog.deleteOne();
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

/* LIKE / UNLIKE BLOG */
router.put("/:id/like", auth, async (req, res) => {
  try {
    console.log("LIKE ROUTE HIT");
    console.log("REQ.USER:", req.user);

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    console.log("BLOG BEFORE:", blog.likes, blog.likedUsers);

    const userId = req.user.id;

    if (!blog.likedUsers) blog.likedUsers = [];

    const index = blog.likedUsers.findIndex(
      (id) => id.toString() === userId
    );

    if (index === -1) {
      blog.likedUsers.push(userId);
      blog.likes = (blog.likes || 0) + 1;
    } else {
      blog.likedUsers.splice(index, 1);
      blog.likes = Math.max((blog.likes || 1) - 1, 0);
    }

    await blog.save();

    console.log("BLOG AFTER:", blog.likes, blog.likedUsers);

    res.json(blog);
  } catch (err) {
    console.error("LIKE ERROR:", err);
    res.status(500).json({ message: "Like failed" });
  }
});


export default router;
