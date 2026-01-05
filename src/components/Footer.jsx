import React from "react";
import { Link } from "react-router-dom";
import certificateimg from "../../public/Images/certificate-img.png";
import element5 from "../../public/Images/element-05.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faPinterest,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faPhone,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { faEnvelopeOpen, faMap } from "@fortawesome/free-regular-svg-icons";
import "../index.css";
const Footer = () => {
  return (
    <>
      {/* ===== Certificate Banner ===== */}
      <section className="certificate-banner py-5">
        <div className="container position-relative">
          <div className="row align-items-center bg-secondary rounded p-4 p-md-5">
            <div className="col-lg-7 text-white">
              <span className="fw-semibold">📘 Get Certificate</span>
              <h2 className="mt-2 mb-3">
                Get Quality Skills Certificate from QAStudy
              </h2>
              <button className="btn btn-light text-primary fw-semibold">
                Get Started Now →
              </button>
            </div>

            <div className="col-lg-5 d-none d-lg-block text-end">
              <img
                src={certificateimg}
                alt="Certificate"
                className="img-fluid certificate-img"
              />
            </div>
          </div>

          <img src={element5} alt="" className="shape shape-1" />
          <img src={element5} alt="" className="shape shape-2" />
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="footer-section pt-5">
        <div className="container">
          <div className="row gy-4">

            {/* Logo */}
            <div className="col-lg-3 col-md-6">
              <Link to="/" className="footer-logo">
                <span>QA</span>Study
              </Link>
              <p className="mt-3">
                QAStudy exceed all expectations! Learn from expert instructors.
              </p>

              <div className="social-icons">
                <FontAwesomeIcon icon={faFacebook} />
                <FontAwesomeIcon icon={faTwitter} />
                <FontAwesomeIcon icon={faInstagram} />
                <FontAwesomeIcon icon={faPinterest} />
              </div>
            </div>

            {/* Navigation */}
            <div className="col-lg-2 col-md-6">
              <h5>Navigation</h5>
              <ul className="list-unstyled">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div className="col-lg-2 col-md-6">
              <h5>Category</h5>
              <ul className="list-unstyled">
                <li>UI/UX Design</li>
                <li>Web Development</li>
                <li>Python</li>
                <li>Digital Marketing</li>
                <li>Graphic Design</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="col-lg-3 col-md-6">
              <h5>Contact Us</h5>
              <p><FontAwesomeIcon icon={faPhone} /> 9146682933</p>
              <p><FontAwesomeIcon icon={faEnvelopeOpen} /> info@gmail.com</p>
              <p><FontAwesomeIcon icon={faMap} /> Pune, India</p>
            </div>

            {/* Subscribe */}
            <div className="col-lg-2 col-md-12">
              <h5>Subscribe</h5>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />
                <button className="btn btn-primary">
                  <FontAwesomeIcon icon={faPaperPlane} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="footer-bottom text-center mt-4 pt-3">
            © 2025 QAStudy. All Rights Reserved | Developed by Akshay Sapte
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
