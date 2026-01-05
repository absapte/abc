import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faMessage,
  faUserCircle,
} from "@fortawesome/free-regular-svg-icons";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import "../index.css";

const blogs = [
  { img: "/Images/blog-image-01.jpg", title: "Navigating the Job Market: Advice for Graduates", views: "1.6K", comments: "26" },
  { img: "/Images/blog-image-02.jpg", title: "The Future of AI in Everyday Life", views: "2.1K", comments: "35" },
  { img: "/Images/blog-image-03.jpg", title: "How to Improve Your Design Skills Quickly", views: "980", comments: "12" },
  { img: "/Images/blog-image-04.jpg", title: "Mastering JavaScript: Tips and Tricks", views: "3.5K", comments: "40" },
  { img: "/Images/blog-image-05.jpg", title: "The Rise of Remote Work: Pros and Cons", views: "1.8K", comments: "28" },
  { img: "/Images/blog-image-06.jpg", title: "Building a Career in Data Science", views: "2.7K", comments: "19" },
  { img: "/Images/blog-image-07.jpg", title: "UI/UX Design Trends in 2025", views: "1.2K", comments: "14" },
  { img: "/Images/blog-image-08.jpg", title: "Why Cybersecurity is More Important Than Ever", views: "2.3K", comments: "22" },
  { img: "/Images/blog-image-09.jpg", title: "Top 10 Tools for Web Developers", views: "4.4K", comments: "50" },
];

const Blog = () => {
  const [userBlogs, setUserBlogs] = useState(() => {
    try {
      const saved = localStorage.getItem("userBlogs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showAddPanel, setShowAddPanel] = useState(false);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("userBlogs", JSON.stringify(userBlogs));
    } catch {
      localStorage.removeItem("userBlogs");
    }
  }, [userBlogs]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Only image files allowed");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const addBlog = (e) => {
    e.preventDefault();
    if (!image || !title) {
      setError("Please provide image and title");
      return;
    }

    setUserBlogs((prev) => [
      ...prev,
      {
        img: image,
        title,
        views: "0",
        comments: "0",
        author: localStorage.getItem("userName") || "User",
      },
    ]);

    setTitle("");
    setImage(null);
    setPreview(null);
    setShowAddPanel(false);
    setError("");
  };

  const allBlogs = [...blogs, ...userBlogs];

  return (
    <section className="py-5">
      <div className="container">

        {/* ADD BLOG */}
        <div className="d-flex justify-content-end mb-4 position-relative">
          <button
            className="btn btn-primary rounded-pill"
            onClick={() => setShowAddPanel(!showAddPanel)}
          >
            Add Blog
          </button>

          {showAddPanel && (
            <div className="p-3 bg-white shadow rounded position-absolute end-0"
              style={{ top: "50px", width: "300px", zIndex: 10 }}>
              <form onSubmit={addBlog}>
                <input type="file" className="form-control mb-2" onChange={handleImageChange} />
                {error && <div className="alert alert-danger py-1">{error}</div>}
                {preview && <img src={preview} className="img-fluid rounded mb-2" alt="" />}
                <input type="text" className="form-control mb-3" placeholder="Blog title"
                  value={title} onChange={(e) => setTitle(e.target.value)} />
                <button className="btn btn-success w-100">Publish</button>
              </form>
            </div>
          )}
        </div>

        {/* BLOG GRID */}
        <div className="row g-4">
          {allBlogs.map((blog, index) => {
            const isUserBlog = index >= blogs.length;

            return (
              <div className="col-md-4" key={index}>
                <div className="blog-card-fixed">

                  <img src={blog.img} alt="blog" className="blog-img-fixed" />

                  <div className="blog-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <h6 className="blog-title-fixed">{blog.title}</h6>

                      {isUserBlog && (
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          className="cursor-pointer"
                          onClick={() =>
                            setOpenMenuIndex(openMenuIndex === index ? null : index)
                          }
                        />
                      )}
                    </div>

                    <div className="blog-meta-fixed">
                      <span><FontAwesomeIcon icon={faUserCircle} /> {blog.author || "Admin"}</span>
                      <span><FontAwesomeIcon icon={faEye} /> {blog.views}</span>
                      <span><FontAwesomeIcon icon={faMessage} /> {blog.comments}</span>
                    </div>

                    <div className="mt-auto">
                      <Link to="/blog" className="btn btn-primary btn-sm w-100 mt-3">
                        Read More
                      </Link>

                      {openMenuIndex === index && isUserBlog && (
                        <button
                          className="btn btn-danger btn-sm w-100 mt-2"
                          onClick={() => {
                            setUserBlogs(
                              userBlogs.filter((_, i) => i !== index - blogs.length)
                            );
                            setOpenMenuIndex(null);
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Blog;
