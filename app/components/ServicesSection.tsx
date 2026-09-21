"use client";

import React, { useEffect, useRef } from "react";
import { FiBox, FiPenTool, FiGrid, FiHome } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ServicesSection.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { 
    title: "3D LED Signage", 
    icon: <FiBox />, 
    desc: "Premium 3D LED signage crafted to give your brand a bold, illuminated presence that stands out day and night." 
  },
  { 
    title: "Custom Sign Boards", 
    icon: <FiPenTool />, 
    desc: "Tailor-made signage solutions designed with precision, combining aesthetics and durability for every business need." 
  },
  { 
    title: "Outdoor Branding", 
    icon: <FiGrid />, 
    desc: "High-impact outdoor branding solutions including hoardings, glow signs, and large-format displays." 
  },
  { 
    title: "Signage Consulting", 
    icon: <FiHome />, 
    desc: "Expert guidance to help you choose the right materials, designs, and placements for maximum brand visibility." 
  },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

useEffect(() => {
  const ctx = gsap.context(() => {

    const cards = cardsRef.current;

    const badge = document.querySelector(".servicesec-badge");
    const heading = document.querySelector(".servicesec-heading");
    const text = document.querySelector(".servicesec-subtext");

    // Initial states
    gsap.set([badge, heading, text], { y: 60, opacity: 0 });
    gsap.set(cards, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });

    // HEADER ANIMATION (bottom → up)
    tl.to(badge, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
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
    }, "-=0.6");

    // LEFT CARD
    tl.fromTo(
      cards[0],
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.3"
    );

    // CENTER CARDS
    tl.fromTo(
      [cards[1], cards[2]],
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
      "-=0.7"
    );

    // RIGHT CARD
    tl.fromTo(
      cards[3],
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.9"
    );

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section className="servicesec" ref={sectionRef}>
      <div className="servicesec-container">

        <div className="servicesec-header-wrapper">
          <div className="servicesec-header-row">

            <div className="servicesec-badge">
              <span className="servicesec-badge-dot"></span>
              What we offer
            </div>

            <div className="servicesec-heading-column">
              <h2 className="servicesec-heading">
                Crafting <span>Premium Signage<br /> Experiences</span>
              </h2>
              <p className="servicesec-subtext">
                At TSA Globe, we design and deliver high-end signage solutions that elevate your brand identity with precision, innovation, and lasting visual impact.
              </p>
            </div>

          </div>
        </div>

        <div className="servicesec-cards">
          {services.map((service, index) => (
            <div
              className="servicesec-card"
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
            >
              <div className="servicesec-card-header">
                <h4>{service.title}</h4>
                <span className="servicesec-card-icon">{service.icon}</span>
              </div>
              <div className="servicesec-card-divider"></div>
              <p className="servicesec-card-desc">{service.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;