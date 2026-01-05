import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-regular-svg-icons";
import "../index.css";
import student1 from "../../public/Images/student-img-01.png";
import student2 from "../../public/Images/student-img-02.png";
import student3 from "../../public/Images/student-img-03.png";
import student4 from "../../public/Images/student-img-04.png";
import student5 from "../../public/Images/student-img-05.png";
import student6 from "../../public/Images/student-img-06.png";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
    

      {/* Contact Info */}
      <section className="contact-info-section py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="contact-card">
                <i className="bi bi-geo-alt"></i>
                <h5>Main Office</h5>
                <p>123, MG Road, Pune, Maharashtra, India</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-card">
                <i className="bi bi-envelope"></i>
                <h5>Email Address</h5>
                <p>qastudy@example.com</p>
                <p>support@example.com</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-card">
                <i className="bi bi-telephone"></i>
                <h5>Phone Number</h5>
                 <p>(020) 2445 6789</p>
                 <p>(020) 2567 1234</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2>Have Questions?</h2>
              <p>
                We are passionate about transforming lives through education.
                Reach out to us anytime.
              </p>

              <div className="d-flex align-items-center gap-3 mt-4">
                <div className="student-images">
                  {[student1, student2, student3, student4, student5, student6].map(
                    (img, i) => (
                      <img src={img} alt="student" key={i} />
                    )
                  )}
                </div>
                <div>
                  ⭐⭐⭐⭐⭐
                  <p className="mb-0 fw-medium">2.5K+ reviews (4.95/5)</p>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="form-box">
                <h4>Get In Touch</h4>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>

                  <button className="btn btn-primary w-100">
                    Send Message
                  </button>

                  {submitted && (
                    <p className="text-success text-center mt-3 fw-medium">
                      Message sent successfully!
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
