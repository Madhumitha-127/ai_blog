import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api.js";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load blogs");
    }
  };

  /* ✅ LIKE / UNLIKE */
  const toggleLike = async (id) => {
    try {
      const res = await api.put(`/blogs/${id}/like`);
      setBlogs((prev) =>
        prev.map((b) => (b._id === id ? res.data : b))
      );
    } catch (err) {
      console.error(err);
      alert("Like failed");
    }
  };

  /* ✅ DELETE */
  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    try {
      await api.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  /* ✅ AI SUMMARY */
  const getSummary = async (id) => {
    try {
      const res = await api.post(`/ai/summary/${id}`);
      alert(res.data.summary);
    } catch (err) {
      console.error(err);
      alert("AI Summary unavailable");
    }
  };

  return (
    <div className="home">
      <div className="grid">
        {blogs.map((blog) => {
          const isOwner =
            blog.author?.toString() === user?._id?.toString();

          return (
            <div key={blog._id} className="card">
              {blog.image && (
                <img src={blog.image} alt={blog.title} />
              )}

              <h3>{blog.title}</h3>
              <p>{blog.content.slice(0, 120)}...</p>

              <div className="actions">
                {/* ❤️ LIKE */}
                <button
                  onClick={() => toggleLike(blog._id)}
                  className="like-btn"
                >
                  ❤️ {blog.likes || 0}
                </button>

                {/* ✏️ EDIT & 🗑 DELETE (OWNER ONLY) */}
                {isOwner && (
                  <>
                    <button
                      onClick={() =>
                        navigate(`/edit/${blog._id}`)
                      }
                      className="edit-btn"
                    >
                      ✏️ Edit
                    </button>

                    <button
                      onClick={() => deleteBlog(blog._id)}
                      className="delete-btn"
                    >
                      🗑 Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
