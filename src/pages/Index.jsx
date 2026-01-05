import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

import { BsCheckAll } from "react-icons/bs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCircle,
  faCalendar,
  faMessage
} from "@fortawesome/free-regular-svg-icons";

import "../index.css";
import CoursesData from "../CoursesData.json";

const Index = () => {
  const navigate = useNavigate(); 

  const categories = ["All", ...Object.keys(CoursesData.Courses)];
  const [activeCategory, setActiveCategory] = useState("All");

  const getCourses = () => {
    if (activeCategory === "All") {
      // Show all courses
      return Object.values(CoursesData.Courses).flat();
    }
    return CoursesData.Courses[activeCategory] || [];
  };

  const courses = getCourses();

  // ✅ LOGIN CHECK BEFORE ENROLL
  const handleEnroll = (course) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login to enroll in this course");
      navigate("/signin"); // ✅ works now
      return;
    }

    // if logged in → enroll page / logic
    navigate("/enroll", { state: { course } });
  };

  return (
    <>
      <section className="course-section py-5">
        <div className="container">
          <h2 className="mb-4">Popular Courses</h2>

          {/* CATEGORY FILTER */}
          <div className="category-filter mb-4 d-flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn ${
                  activeCategory === cat
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* COURSE CARDS */}
          <div className="row g-4">
            {courses.map((course, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="course-card card h-100 d-flex flex-column">
                  <img
                    src={course.CourseImage}
                    className="card-img-top"
                    alt={course.title}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5>{course.title}</h5>
                    <p className="small text-muted">
                      {course.lessons} Lessons • {course.level}
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <span className="price">${course.price}</span>

                      {/* ✅ ENROLL BUTTON */}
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
