"use client";

import React, { useState } from "react";
import "./ProjectsSection.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { img: "/images/work1.jpeg", title: "3D LED Storefront Signage", place: "Retail Store", year: "2024" },
  { img: "/images/premium_signage.png", title: "ACP Front Elevation Branding", place: "Corporate Office", year: "2023" },
  { img: "/images/work3.png", title: "Neon Signage Installation", place: "Cafe & Lounge", year: "2024" },
  { img: "/images/work4.png", title: "LED Display & Running Board", place: "Showroom", year: "2023" },
  { img: "/images/work5.jpeg", title: "Outdoor Hoarding & Flex Printing", place: "Commercial Site", year: "2022" },
  { img: "/images/work6.jpeg", title: "Complete Branding & Signage Setup", place: "Retail Chain", year: "2024" },
   { img: "/images/work7.png", title: "Premium Backlit Signage", place: "Shopping Mall", year: "2024" },
  { img: "/images/work8.jpeg", title: "Glass Branding & Frost Film", place: "Office Interior", year: "2023" },
  { img: "/images/work9.png", title: "Pylon Sign & Outdoor Branding", place: "Highway Site", year: "2024" },
];
const ProjectsSection = () => {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
const cardsRef = useRef<HTMLDivElement[]>([]);
const headerRef = useRef<HTMLDivElement | null>(null);

  const maxIndex = projects.length - 3; // because 3 visible

const nextSlide = () => {
  if (index < maxIndex) {
    setIndex(index + 1);
  } else {
    setIndex(0); // 👈 go back to start
  }
};

const prevSlide = () => {
  if (index > 0) {
    setIndex(index - 1);
  } else {
    setIndex(maxIndex); // 👈 go to end
  }
};
useEffect(() => {
  const ctx = gsap.context(() => {

    const badge = document.querySelector(".projectsec-badge");
    const heading = document.querySelector(".projectsec-heading");
    const text = document.querySelector(".projectsec-subtext");
    const cards = cardsRef.current;

    // ✅ Initial state
    gsap.set([badge, heading, text], {
      y: 60,
      opacity: 0,
    });

    // ⚠️ Use yPercent instead of y (to NOT break layout)
    gsap.set(cards, {
      yPercent: 20,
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

    // 🔹 HEADER animation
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

    tl.to(text, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    }, "-=0.7");

    // 🔹 CARDS animation (one by one)
    tl.to(cards, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2, // 👈 key effect
    }, "-=0.5");

  }, sectionRef);

  return () => ctx.revert();
}, []);
useEffect(() => {
  const interval = setInterval(() => {
    setIndex((prev) => {
      if (prev < maxIndex) {
        return prev + 1;
      } else {
        return 0; // loop back
      }
    });
  }, 3000); // ⏱ change time here (3000ms = 3 sec)

  return () => clearInterval(interval); // cleanup
}, [maxIndex]);

  return (
<section className="projectsec" id="project-section" ref={sectionRef}>
      <div className="projectsec-container">

        {/* HEADER */}
      <div className="projectsec-header-wrapper" ref={headerRef}>
          <div className="projectsec-header-row">

            <div className="projectsec-badge">
              <span className="projectsec-badge-dot"></span>
              Our Projects
            </div>

            <div className="projectsec-heading-column">
              <h2 className="projectsec-heading">
              Signature Projects that <span>Showcase Our Work</span>
              </h2>
              <p className="projectsec-subtext">
             Explore our portfolio of premium signage and branding projects, designed to elevate businesses with impactful visuals and high-quality execution.
              </p>
            </div>

          </div>
        </div>

        {/* SLIDER */}
        <div className="projectsec-slider">

          {/* LEFT ARROW */}
     <button className="projectsec-arrow left" onClick={prevSlide}>
  <FiChevronLeft />
</button>

          {/* TRACK */}
          <div
            className="projectsec-track"
            style={{ transform: `translateX(-${index * 33.333}%)` }}
          >
            {projects.map((item, i) => (
<div
  className="projectsec-card"
  key={i}
  ref={(el) => {
    if (el) cardsRef.current[i] = el;
  }}
>
  <div className="projectsec-img">

    {/* 👇 BADGE */}
    <div className="projectsec-img-badge">
    Featured Work
    </div>

    <img src={item.img} alt={item.title} />
  </div>

  <div className="projectsec-content">
    <h4>{item.title}</h4>
    <span className="projectsec-meta">
      {item.place} • {item.year}
    </span>
  </div>
</div>
            ))}
          </div>

          {/* RIGHT ARROW */}
       
<button className="projectsec-arrow right" onClick={nextSlide}>
  <FiChevronRight />
</button>

        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;