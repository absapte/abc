import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faCircleUser } from "@fortawesome/free-solid-svg-icons";
import "../index.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // Navbar scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Load username from localStorage on mount
  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);

    // Listen for login events
    const handleUserLogin = () => {
      setUserName(localStorage.getItem("userName") || "");
    };
    window.addEventListener("userLogin", handleUserLogin);

    return () => window.removeEventListener("userLogin", handleUserLogin);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUserName("");
    navigate("/signin");
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-xl fixed-top custom-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4 unbounded-font" to="/">
            <span className="text-primary">QA</span>Study
          </Link>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileMenu"
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>

          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mx-auto gap-xl-4">
              <li className="nav-item"><Link className="nav-link nav-hover" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link nav-hover" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link nav-hover" to="/courses">Courses</Link></li>
              <li className="nav-item"><Link className="nav-link nav-hover" to="/blog">Blog</Link></li>
              <li className="nav-item"><Link className="nav-link nav-hover" to="/contact">Contact</Link></li>
              {userName && (
                <li className="nav-item"><Link className="nav-link nav-hover" to="/enrollments">My Enrollments</Link></li>
              )}
            </ul>

            <div className="d-flex align-items-center gap-3">
              {!userName ? (
                <Link to="/signin" className="btn btn-outline-primary rounded-pill px-4">
                  <FontAwesomeIcon icon={faCircleUser} className="me-2" /> Sign In
                </Link>
              ) : (
                <>
                  <span className="fw-semibold text-primary">{userName}</span>
                  <button className="btn btn-outline-danger rounded-pill px-4" onClick={handleLogout}>Logout</button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileMenu">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title fw-bold unbounded-font">
            <span className="text-primary">QA</span>Study
          </h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav text-center gap-3">
            <li><Link className="nav-link" to="/">Home</Link></li>
            <li><Link className="nav-link" to="/about">About</Link></li>
            <li><Link className="nav-link" to="/courses">Courses</Link></li>
            <li><Link className="nav-link" to="/blog">Blog</Link></li>
            <li><Link className="nav-link" to="/contact">Contact</Link></li>
            {userName && (
              <li><Link className="nav-link" to="/enrollments">My Enrollments</Link></li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
