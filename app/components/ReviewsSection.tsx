"use client";

import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import "./ReviewsSection.css";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviewsData = [
  {
    text: "TSA Globe delivered exactly what we needed. The 3D LED signage completely transformed our storefront and attracted more customers instantly.",
    clientName: "Rajesh Sharma",
    clientCompany: "Retail Store Owner",
    clientImg: "/images/test-new1.png",
  },
  {
    text: "Highly professional team with excellent execution. From design to installation, everything was handled smoothly and on time.",
    clientName: "Aman Gupta",
    clientCompany: "Corporate Office",
    clientImg: "/images/test-new3.png",
  },
  {
    text: "Their signage quality and finishing are outstanding. We’ve received so many compliments after the installation.",
    clientName: "Simran Kaur",
    clientCompany: "Cafe & Lounge",
    clientImg: "/images/test-new2.png",
  },
];

const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
const headerRef = useRef<HTMLDivElement | null>(null);
const leftRef = useRef<HTMLImageElement | null>(null);
const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
  const ctx = gsap.context(() => {

    const badge = document.querySelector(".reviewsec-badge-wrapper");
    const heading = document.querySelector(".reviewsec-heading");

    // 🔹 Initial states
    gsap.set([badge, heading], {
      y: 60,
      opacity: 0,
    });

    gsap.set(leftRef.current, {
      x: -100,
      opacity: 0,
    });

    gsap.set(rightRef.current, {
      x: 100,
      opacity: 0,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    // 🔹 HEADER (bottom → up)
    tl.to(badge, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
    });

    tl.to(heading, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    }, "-=0.5");

    // 🔹 LEFT IMAGE (left → center)
    tl.to(leftRef.current, {
      x: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
    }, "-=0.6");

    // 🔹 RIGHT CONTENT (right → center)
    tl.to(rightRef.current, {
      x: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
    }, "-=1");

  }, sectionRef);

  return () => ctx.revert();
}, []);

  const currentReview = reviewsData[currentIndex];

  return (
   <section className="reviewsec" ref={sectionRef}>
      <div className="reviewsec-container">

        {/* Header */}
     <div className="reviewsec-header-wrapper" ref={headerRef}>
          <div className="reviewsec-header-row">
            <div className="reviewsec-badge-wrapper">
              <span className="reviewsec-badge-dot"></span>
             Client Testimonials
            </div>
            <div className="reviewsec-heading-column">
              <h2 className="reviewsec-heading">
              Trusted by Businesses<br /><span>Across Industries</span>
              </h2>
            </div>
          </div>
        </div>

        {/* Review content */}
        <div className="reviewsec-content">
       <img
  src="/images/reviewimg.png"
  alt="Review Illustration"
  className="reviewsec-img"
  ref={leftRef}
/>

       <div className="reviewsec-text" ref={rightRef}>
            {/* Rating row stays static */}
            <div className="reviewsec-rating-row">
              <div className="reviewsec-rating-left">
                <div className="reviewsec-number">4.8</div>
                <div className="reviewsec-stars-total">
                  <div className="reviewsec-stars">
                    {Array(5).fill(0).map((_, idx) => (
                      <FaStar key={idx} color="#caa05c" />
                    ))}
                  </div>
                  <div className="reviewsec-total">1,200+ reviews</div>
                </div>
              </div>
              <p className="reviewsec-short-para">
               TSA Globe has been delivering high-quality signage and branding solutions, helping businesses stand out with impactful visual presence.
              </p>
            </div>

            <hr className="reviewsec-divider" />

            {/* Sliding review text + client info ONLY */}
            <div className="reviewsec-slide-wrapper">
              <div key={currentIndex} className="reviewsec-slide">
                <p className="reviewsec-paragraph">"{currentReview.text}"</p>
                <div className="reviewsec-client">
                  <img
                    src={currentReview.clientImg}
                    alt={currentReview.clientName}
                    className="reviewsec-client-img"
                  />
                  <div className="reviewsec-client-info">
                    <p className="reviewsec-client-name">{currentReview.clientName}</p>
                    <p className="reviewsec-client-company">{currentReview.clientCompany}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;