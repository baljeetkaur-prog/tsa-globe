"use client";

import React, { useState, useEffect, useRef } from "react";
import "./Carousel.css";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import gsap from "gsap";

// 🔥 MAIN SLIDES
const slides = [
  {
    img: "/images/tsacarousel2.png",
    title: "Luxury Signage That Defines Your Brand",
    desc: "At TSA Globe, we craft premium signage solutions that elevate your brand presence with precision, elegance, and lasting visual impact.",
  },
  {
    img: "/images/interior1.jpeg",
    title: "Innovative Displays & Visual Experiences",
    desc: "From 3D LED letters to bespoke installations, we transform spaces into powerful brand statements that captivate and inspire.",
  },
  {
    img: "/images/babas-carousel.png",
    title: "Custom Signage Crafted to Perfection",
    desc: "We design and manufacture tailor-made signage solutions that reflect your brand identity with unmatched quality and attention to detail.",
  },
  {
    img: "/images/carousel-padam.png",
    title: "Precision Engineering Meets Creative Design",
    desc: "Our expert craftsmanship and cutting-edge technology deliver signage solutions that combine durability, aesthetics, and flawless execution.",
  },
];

const cardSlides = [
  {
    number: "10K+",
    title: "Projects Delivered with Excellence",
    services: ["3D LED Signage", "ACP Sign Boards", "Outdoor Branding"],
    img: "/images/minicarousel1.png",
  },
  {
    number: "500+",
    title: "Trusted Clients Across Industries",
    services: ["Glow Sign Boards", "LED Displays", "Custom Installations"],
    img: "/images/minislide2.png",
  },
  {
    number: "100%",
    title: "Commitment to Quality & Innovation",
    services: ["Premium Materials", "Modern Designs", "Expert Installation"],
    img: "/images/minicarousel3.png",
  },
  {
    number: "24/7",
    title: "Reliable Support & Maintenance",
    services: ["On-site Service", "Quick Repairs", "Annual Maintenance"],
    img: "/images/minicarousel4.png",
  }
];
const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);

  // Refs for GSAP animations
  const slideRef = useRef<Array<HTMLDivElement | null>>([]);
  const contentRef = useRef<Array<HTMLDivElement | null>>([]);
  const blackRef = useRef<Array<HTMLDivElement | null>>([]);
  const miniRef = useRef<HTMLDivElement | null>(null);
  const scrollToProjects = () => {
  const section = document.getElementById("project-section");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

  // 🔹 Main slider auto
useEffect(() => {
  const interval = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 9000);
  return () => clearInterval(interval);
}, []);

  // 🔹 Mini slider auto
  useEffect(() => {
    const interval = setInterval(() => setCardIndex((prev) => (prev + 1) % cardSlides.length), 9000);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Animate slide on change
  useEffect(() => {
    const tl = gsap.timeline();

    const currentSlide = slideRef.current[current];
    const currentContent = contentRef.current[current];
    const currentBlack = blackRef.current[current];

    if (!currentSlide || !currentContent || !currentBlack) return;

    // Reset positions
    gsap.set(currentSlide, { y: "-100%" });
    gsap.set(currentBlack, { y: "-100%" });
    gsap.set(currentContent.querySelectorAll("h1, p, .tsa-cta-btn"), { x: -100, opacity: 0 });

   tl.to(currentBlack, { y: "0%", duration: 1, ease: "power2.out" });
tl.to(currentSlide, { y: "0%", duration: 1.5, ease: "power3.out" }, "-=0.5");
tl.to(currentBlack, { y: "100%", duration: 1, ease: "power2.in" });

    // Text animation
    tl.to(currentContent.querySelectorAll("h1, p, .tsa-cta-btn"), {
      x: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    }, "-=0.3");

  }, [current]);
  useEffect(() => {
  const tl = gsap.timeline();

  tl.from(".tsa-mini-slide.active .tsa-card", {
    y: 120,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
  });

}, []);
  

  return (
    <div className="tsa-carousel">
      <div className="tsa-arrows">
  <button
    className="tsa-arrow tsa-arrow-left"
    onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
  >
    &#10094;
  </button>
  <button
    className="tsa-arrow tsa-arrow-right"
    onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
  >
    &#10095;
  </button>
</div>

      {/* MAIN SLIDES */}
      {slides.map((slide, index) => (
        <div key={index} className={`tsa-slide ${index === current ? "active" : ""}`}>
          
          {/* IMAGE */}
          <div
            className="tsa-bg"
            ref={(el) => { slideRef.current[index] = el }}
            style={{ backgroundImage: `url(${slide.img})` }}
          ></div>

          {/* BLACK DROP */}
          <div
            className="tsa-black-layer"
            ref={(el) => { blackRef.current[index] = el }}
          ></div>

          {/* TEXT */}
          <div className="tsa-overlay">
            <div className="tsa-container">
              <div
                className="tsa-overlay-content"
                ref={(el) => { contentRef.current[index] = el }}
              >
                 <div className="tsa-badge">
                  <span className="tsa-badge-dot"></span>
                 Premium Signage Experts
                </div> 
                 <h1>{slide.title}</h1> 
                <p className="tsa-subtext">{slide.desc}</p>
             <button className="tsa-cta-btn" onClick={scrollToProjects}>
  View Our Signage Projects
  <span className="tsa-btn-icon">
    <FiArrowUpRight className="tsa-btn-arrow" />
  </span>
</button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* MINI CAROUSEL */}
      <div className="tsa-mini-wrapper">
        <div className="tsa-container">
          <div className="tsa-mini-carousel">
            {cardSlides.map((card, index) => (
              <div key={index} className={`tsa-mini-slide ${index === cardIndex ? "active" : ""}`}>
                <div className="tsa-card tsa-card-text-carousel">
                  <h2 className="tsa-card-number">{card.number}</h2>
                  <h4 className="tsa-card-title">{card.title}</h4>
                  <ul className="tsa-card-services">
                    {card.services.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div className="tsa-card tsa-card-image">
                  <img src={card.img} alt="slider" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SCROLL BUTTON */}
      <div className="tsa-scroll-down">
        <button className="tsa-scroll-btn"><FiChevronDown /></button>
      </div>

    </div>
  );
};

export default Carousel;