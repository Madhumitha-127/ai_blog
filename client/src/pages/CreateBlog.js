import { useState } from "react";
import api from "../api.js";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const submit = async () => {
    const form = new FormData();
    form.append("title", title);
    form.append("content", content);
    if (image) form.append("image", image);

    try {
      await api.post("/blogs", form);
      navigate("/");
    } catch {
      alert("Failed to publish blog");
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-950 min-h-screen p-10">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        ✍️ Create Blog
      </h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full mb-4 p-3 rounded-xl"
      />

      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Content"
        className="w-full h-40 mb-4 p-3 rounded-xl"
      />

      <input
        type="file"
        onChange={e => setImage(e.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={submit}
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl"
      >
        Publish
      </button>
    </div>
  );
}
