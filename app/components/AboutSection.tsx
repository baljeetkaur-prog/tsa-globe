"use client";

import React from "react";
import "./AboutSection.css";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
const leftRef = useRef<HTMLDivElement | null>(null);
const rightRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  const ctx = gsap.context(() => {

    // Initial state
   gsap.set(leftRef.current, { x: -150, opacity: 0 });
gsap.set(rightRef.current, { x: 150, opacity: 0 });

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: sectionRef.current,
    start: "top 80%", // triggers when section enters viewport
    toggleActions: "play none none none",
    once: true, // ensures it runs only once (premium feel)
    // markers: true, // enable this temporarily for debugging
  },
});

    // LEFT (content)
tl.to(leftRef.current, {
  x: 0,
  opacity: 1,
  duration: 1.8, // slower
  ease: "power2.out", // softer than power3
});

// RIGHT (slight delay overlap)
tl.to(rightRef.current, {
  x: 0,
  opacity: 1,
  duration: 1.8,
  ease: "power2.out",
}, "-=1.2");

  }, sectionRef);

  return () => ctx.revert();
}, []);
  return (
    <section className="aboutsec" ref={sectionRef}>
  <div className="aboutsec-container">
        
        {/* LEFT CONTENT */}
       <div className="aboutsec-left" ref={leftRef}>
          
          {/* Badge */}
         <div className="aboutsec-badge">
  <span className="aboutsec-badge-dot"></span>
  Started in 2003
</div>

          {/* Heading */}
       <h2 className="aboutsec-heading">
Where Brands Stand Out, and{" "}
<span>Signage Comes Alive</span>
</h2>

          {/* Points */}
   <div className="aboutsec-points">
  <div className="aboutsec-point">
    <FiCheck className="aboutsec-icon" />
    <span>Premium 3D LED & illuminated signage</span>
  </div>
  <div className="aboutsec-point">
    <FiCheck className="aboutsec-icon" />
    <span>Custom-designed branding solutions</span>
  </div>
  <div className="aboutsec-point">
    <FiCheck className="aboutsec-icon" />
    <span>Durable materials with flawless finish</span>
  </div>
  <div className="aboutsec-point">
    <FiCheck className="aboutsec-icon" />
    <span>End-to-end execution & installation</span>
  </div>
</div>

          {/* Paragraph */}
          <p className="aboutsec-text">
           At TSA Globe, we combine innovation, precision, and craftsmanship to deliver premium signage solutions that make brands impossible to ignore. Since 2003, we have been helping businesses create powerful visual identities through high-quality, custom-built signage designed to leave a lasting impression.
          </p>

          {/* Button */}
<Link href="/about" className="aboutsec-btn">
  Discover Our Story
  <span className="aboutsec-btn-icon">
    <FiArrowUpRight className="aboutsec-btn-arrow" />
  </span>
</Link>
        </div>

        {/* RIGHT IMAGE */}
      <div className="aboutsec-right" ref={rightRef}>
          <img
            src="/images/aboutimg.png"
            alt="About TSA Globe"
            className="aboutsec-img"
          />

          {/* Overlay Text */}
          <div className="aboutsec-overlay-text">
            TSA GLOBE
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;