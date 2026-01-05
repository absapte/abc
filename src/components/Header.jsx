import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Header = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div
          className="container hero-content mx-auto"
          style={{
            backgroundColor: "rgba(255, 0, 0, 0.03)",
            boxShadow: "0 15px 40px rgba(220, 38, 38, 0.15)",
          }}
        >
          <h1 className="hero-title mb-3">
            Find Your <span className="highlight-text">Ideal</span> Course
          </h1>

          <p className="lead text-primary text-center mx-auto mb-4 col-lg-8">
            Build skills that shape your
            <span className="text-danger opacity-75 fw-medium"> future </span>
            with expert-led courses
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/courses" className="btn btn-secondary btn-lg hero-btn">
              Get Started
            </Link>

            <Link
              to="/courses"
              className="btn btn-outline-warning btn-lg hero-btn-outline"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
