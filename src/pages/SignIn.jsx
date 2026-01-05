import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../index.css";
import learningImage from "../../public/Images/learning_image.png";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
      const data = await res.json();

      if (data.length > 0) {
        // ✅ Login success
        localStorage.setItem("userId", data[0].id);
        localStorage.setItem("userName", data[0].name);

        // Dispatch custom event so Navbar knows user logged in
        window.dispatchEvent(new Event("userLogin"));

        navigate("/"); // redirect after login
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <section className="auth-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="auth-card">
              <h2>Welcome Back</h2>
              <p className="text-muted">Sign in to your account and continue learning</p>

              <form onSubmit={handleSubmit}>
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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-danger small mb-3">{error}</p>}

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <Link to="#" className="auth-link">Forgot Password?</Link>
                  <span className="small">
                    New here? <Link to="/signup" className="auth-link fw-semibold">Create Account</Link>
                  </span>
                </div>

                <button type="submit" className="btn btn-primary w-100">Sign In</button>
              </form>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <div className="auth-image">
              <img src={learningImage} alt="learning" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignIn;
