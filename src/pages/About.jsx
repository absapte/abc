import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../index.css";

const About = () => {
  const testimonials = [
    {
      rating: 5,
      text:
        "I've taken several courses and gained valuable skills that helped advance my career.",
      name: "John D",
      role: "Graphic Designer",
      img: "/Images/testi-img1.png",
    },
    {
      rating: 4.5,
      text:
        "The flexibility and structured content completely changed my learning experience.",
      name: "Sarah L",
      role: "UI/UX Designer",
      img: "/Images/testi-img2.png",
    },
    {
      rating: 5,
      text:
        "Great platform with well-designed courses and expert instructors.",
      name: "Alena",
      role: "Frontend Developer",
      img: "/Images/testi-img3.png",
    },
  ];

  const featureIcons = [
    { img: "/Images/features-icon1.png", title: "Learn Latest Skills" },
    { img: "/Images/features-icon2.png", title: "Career Ready" },
    { img: "/Images/features-icon3.png", title: "Earn Certificate" },
  ];

  return (
    <>
     

      {/* Intro */}
      <section className="about-intro py-4 mt">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6 ">
              <h2>Build Better Skills, Faster</h2>
              <p>
                Explore new skills, deepen existing passions, and unlock career
                opportunities with industry-ready learning.
              </p>
              <Link to="/courses" className="btn btn-primary rounded-pill">
                Explore Courses
              </Link>
            </div>
            <div className="col-lg-6 text-center">
              <img
                src="/Images/about-img.png"
                className="img-fluid rounded"
                alt="about"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="about-features py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {featureIcons.map((feature, i) => (
              <div className="col-md-4" key={i}>
                <div className="feature-card text-center">
                  <img src={feature.img} alt={feature.title} />
                  <h5>{feature.title}</h5>
                  <p>High-quality content designed by industry professionals.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <div className="row text-center gy-4">
            <div className="col-md-3">
              <h3>50K+</h3>
              <p>Online Courses</p>
            </div>
            <div className="col-md-3">
              <h3>100+</h3>
              <p>Expert Mentors</p>
            </div>
            <div className="col-md-3">
              <h3>Lifetime</h3>
              <p>Access</p>
            </div>
            <div className="col-md-3">
              <h3>Certified</h3>
              <p>Completion</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="about-testimonials py-5">
        <div className="container text-center mb-4">
          <h2>What Our Students Say</h2>
          <p>Real stories from successful learners</p>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation
          loop
          breakpoints={{
            992: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-card">
                <p>"{t.text}"</p>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <img src={t.img} alt={t.name} />
                  <div>
                    <h6>{t.name}</h6>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};

export default About;
