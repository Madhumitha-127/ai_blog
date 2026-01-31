import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api.js";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [summary, setSummary] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    API.get("/blogs").then((res) => {
      const found = res.data.find((b) => b._id === id);
      setBlog(found);
    });
  }, [id]);

  const getUserId = () => {
    try {
      const token = localStorage.getItem("token");
      return JSON.parse(atob(token.split(".")[1])).id;
    } catch {
      return null;
    }
  };

  const userId = getUserId();

  const likeBlog = async () => {
    const res = await API.put(`/blogs/${id}/like`);
    setBlog(res.data);
  };

  const generateSummary = async () => {
    const res = await API.post("/ai/summary", {
      text: blog.content,
    });
    setSummary(res.data.summary);
  };

  const addComment = async () => {
    await API.post(`/blogs/${id}/comment`, {
      text: comment,
    });
    setComment("");
    const res = await API.get("/blogs");
    setBlog(res.data.find((b) => b._id === id));
  };

  if (!blog) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading blog...
      </div>
    );
  }

  const liked = blog.likes.includes(userId);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* BACK */}
      <Link
        to="/"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Blogs
      </Link>

      {/* IMAGE */}
      <img
        src={`https://source.unsplash.com/800x500/?ai,technology&sig=${blog._id}`}
        alt="cover"
        className="w-full h-72 object-cover rounded-2xl mb-6"
      />

      {/* TITLE */}
      <h1 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
        {blog.title}
      </h1>

      {/* CONTENT */}
      <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
        {blog.content}
      </p>

      {/* ACTIONS */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <button
          onClick={likeBlog}
          className={`px-6 py-2 rounded-full ${
            liked
              ? "bg-pink-500 text-white"
              : "bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300"
          }`}
        >
          ❤️ {blog.likes.length}
        </button>

        <button
          onClick={generateSummary}
          className="px-6 py-2 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
        >
          🤖 AI Summary
        </button>

        <Link
          to={`/edit/${blog._id}`}
          className="px-6 py-2 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
        >
          ✏️ Edit
        </Link>
      </div>

      {/* AI SUMMARY */}
      {summary && (
        <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded mb-6">
          {summary}
        </div>
      )}

      {/* COMMENTS */}
      <h3 className="text-xl font-semibold mb-3">💬 Comments</h3>

      <ul className="space-y-2 mb-4">
        {blog.comments.map((c, i) => (
          <li
            key={i}
            className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded"
          >
            {c.text}
          </li>
        ))}
      </ul>

      <div className="flex gap-3">
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 border rounded-full px-4 py-2 dark:bg-gray-800 dark:text-white"
        />
        <button
          onClick={addComment}
          className="bg-blue-600 text-white px-6 py-2 rounded-full"
        >
          Post
        </button>
      </div>
    </div>
  );
}
