import { useEffect, useState } from "react";
import { getBlogs } from "../services/blogService";

function BlogList() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {

    fetchBlogs();

  }, []);

  const fetchBlogs = async () => {

    try {

      const response = await getBlogs();

      setBlogs(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div>

      <h2>All Blogs</h2>

      {
        blogs.map((blog) => (

          <div key={blog.id}>

            <h3>{blog.title}</h3>

            <p>{blog.content}</p>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default BlogList;