import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Enroll = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");
  const course = location.state?.course;

  const [note, setNote] = useState("");

  useEffect(() => {
    if (!userId || !course) {
      navigate("/signin");
    }
  }, [userId, course, navigate]);

  const handleEnroll = async () => {
    const enrollmentData = {
      userId: String(userId),
      userName,
      courseTitle: course.title,
      level: course.level,
      price: course.price,
      date: new Date().toISOString().split("T")[0],
      note
    };

    try {
      const res = await fetch("http://localhost:3000/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enrollmentData),
      });

      if (res.ok) {
        alert("Course enrolled successfully!");
        navigate("/enrollments");
      } else {
        alert("Failed to enroll course");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  if (!course) return null;

  return (
    <div className="container py-5">
      <h2 className="mb-3">Enroll in {course.title}</h2>
      <p><strong>User:</strong> {userName}</p>
      <p><strong>Price:</strong> ${course.price}</p>

      <div className="mb-3">
        <label className="form-label">Note (optional)</label>
        <input
          type="text"
          className="form-control"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" onClick={handleEnroll}>
        Confirm Enroll
      </button>
    </div>
  );
};

export default Enroll;
