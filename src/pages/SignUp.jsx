import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-regular-svg-icons";

import learningImage from "../../public/Images/learning_image.png";
import "../index.css";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      // Check if user already exists
      const checkRes = await fetch(
        `http://localhost:3000/users?email=${email}`
      );
      const existingUser = await checkRes.json();

      if (existingUser.length > 0) {
        setError("Email already registered");
        return;
      }

      // Create new user
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      setSuccess("Account created successfully!");
      setTimeout(() => navigate("/signin"), 1500);
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <>
      
      {/* SIGN UP */}
      <section className="auth-section">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* FORM */}
            <div className="col-lg-6">
              <div className="auth-card">
                <h2>Create Account</h2>
                <p className="text-muted">
                  Join our learning community today
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-danger small mb-3">{error}</p>
                  )}
                  {success && (
                    <p className="text-success small mb-3">{success}</p>
                  )}

                  <div className="mb-4 text-end">
                    <span className="small">
                      Already have an account?{" "}
                      <Link to="/signin" className="auth-link fw-semibold">
                        Sign In
                      </Link>
                    </span>
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Create Account
                  </button>
                </form>
              </div>
            </div>

            {/* IMAGE */}
            <div className="col-lg-6 text-center">
              <div className="auth-image">
                <img
                  src={learningImage}
                  alt="learning"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SignUp;
