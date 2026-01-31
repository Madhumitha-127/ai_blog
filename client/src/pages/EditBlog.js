import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  /*LOAD BLOG*/
  useEffect(() => {
    const loadBlog = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/blogs/${id}`
        );

        setTitle(res.data.title);
        setContent(res.data.content);
        setLoading(false);
      } catch (err) {
        alert("Failed to load blog");
        navigate("/");
      }
    };

    loadBlog();
  }, [id, navigate]);

  /*UPDATE BLOG */
  const updateBlog = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/blogs/${id}`,
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) {
    return <p className="p-10">Loading blog...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-2xl font-bold mb-6">✏️ Edit Blog</h1>

      <input
        className="w-full p-3 border rounded mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        className="w-full p-3 border rounded mb-6 h-40"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
      />

      <div className="flex gap-4">
        <button
          onClick={updateBlog}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Update Blog
        </button>

        <button
          onClick={() => navigate("/")}
          className="bg-gray-300 px-6 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
