import Blog from "../models/blog.js";

export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Optional: ownership check
    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    blog.title = req.body.title;
    blog.content = req.body.content;

    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};
