// src/pages/Course.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CoursesData from "../CoursesData.json";
import "../index.css";

const Course = () => {
  const navigate = useNavigate();

  // Categories + "All"
  const categories = ["All", ...Object.keys(CoursesData.Courses)];

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  // Get courses based on category & sorting
  const getCourses = () => {
    let selectedCourses = activeCategory === "All"
      ? Object.values(CoursesData.Courses).flat()
      : CoursesData.Courses[activeCategory] || [];

    switch (sortBy) {
      case "Oldest":
        return [...selectedCourses].reverse();
      case "PriceLowHigh":
        return [...selectedCourses].sort((a, b) => a.price - b.price);
      case "PriceHighLow":
        return [...selectedCourses].sort((a, b) => b.price - a.price);
      default:
        return selectedCourses;
    }
  };

  const courses = getCourses();
  const totalCourse = Object.values(CoursesData.Courses).flat().length;

  const handleEnroll = (course) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login to enroll in this course");
      navigate("/signin");
      return;
    }
    navigate("/enroll", { state: { course } });
  };

  return (
    <section className="course-section py-5">
      <div className="container">
        {/* Top Bar */}
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <p className="mb-2">
            Showing <strong>{courses.length}</strong> of <strong>{totalCourse}</strong> Courses
          </p>
          <select
            className="form-select w-auto"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="PriceLowHigh">Price: Low to High</option>
            <option value="PriceHighLow">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="category-filter mb-4 d-flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn ${
                activeCategory === category
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        <div className="row g-4">
          {courses.length > 0 ? (
            courses.map((course, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="course-card card h-100 d-flex flex-column">
                  <img
                    src={course.CourseImage}
                    alt={course.title}
                    className="card-img-top"
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{course.title}</h5>
                    <div className="d-flex justify-content-between small mb-2">
                      <span>{course.lessons} Lessons</span>
                      <span>{course.level}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-warning">
                        ⭐ {course.rating} ({course.reviews})
                      </span>
                      <small>{course.instructor}</small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-auto border-top pt-3">
                      <h5 className="price">${course.price}</h5>
                      <button
                        className="btn btn-primary course-btn"
                        onClick={() => handleEnroll(course)}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No Courses Available</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Course;
