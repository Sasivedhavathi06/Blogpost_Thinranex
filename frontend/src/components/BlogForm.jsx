import { useState } from "react";
import { createBlog } from "../services/blogService";

function BlogForm() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addBlog = async () => {

    try {

      await createBlog({
        title,
        content
      });

      alert("Blog Added Successfully");

      setTitle("");
      setContent("");

    } catch (error) {

      console.log(error);

      alert("Error Adding Blog");
    }
  };

  return (

    <div>

      <h2>Create Blog</h2>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br /><br />

      <button onClick={addBlog}>
        Add Blog
      </button>

    </div>
  );
}

export default BlogForm;