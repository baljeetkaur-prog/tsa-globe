"use client";

import React, { useState } from "react";
import "./MainServices.css";
import { FiArrowUpRight } from "react-icons/fi";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const serviceList = [
  {
    title: "Advertisement Solutions",
    img: "/images/advertisement.png",
    desc: "Complete advertising solutions including flex printing, hoardings, brochures, visiting cards, menus, custom merchandise printing, and more to promote your brand effectively.",
  },
  {
    title: "Flex Printing & Hoardings",
    img: "/images/flex_print.png",
    desc: "High-quality flex printing, large-format hoardings, wallpapers, and vinyl applications designed for maximum outdoor and indoor visibility.",
  },
  {
    title: "Branding & Print Materials",
    img: "/images/businesscards.jpeg",
    desc: "Professional printing services including pamphlets, brochures, visiting cards, menus, T-shirt printing, pen printing, and custom branding materials.",
  },
  {
    title: "Premium Signage Solutions",
    img: "/images/sachdeva.png",
    desc: "Expert signage services including logos, 3D LED letters, neon signage, LED displays, standees, and ACP front elevation for impactful brand presence.",
  },
  {
    title: "LED & Display Systems",
    img: "/images/led2.jpeg",
    desc: "Advanced LED solutions such as running LED displays, LED standees, illuminated panels, and dynamic digital signage systems.",
  },
  {
    title: "Interior & Fit-Out Services",
    img: "/images/interior.jpeg",
    desc: "Complete interior solutions including wooden work, paint, electrical work, flooring, glass work, railings, CCTV installation, and decorative setups.",
  },
];

const MainServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
const headerRef = useRef<HTMLDivElement | null>(null);
const contentRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  const ctx = gsap.context(() => {

    // Select elements
    const badge = document.querySelector(".mainservices-badge");
    const heading = document.querySelector(".mainservices-heading");
    const text = document.querySelector(".mainservices-subtext");
    const items = gsap.utils.toArray(".mainservices-item");

    // Initial state
    gsap.set([badge, heading, text], {
      y: 80,
      opacity: 0,
    });

    gsap.set(contentRef.current, {
      y: 100,
      opacity: 0,
    });
    gsap.set(items, {
  y: 80,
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

    // HEADER (bottom → up)
    tl.to(badge, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    });

    tl.to(heading, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
    }, "-=0.6");

    tl.to(text, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
    }, "-=0.8");

    // CONTENT (image + list together)
    tl.to(contentRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
    }, "-=0.6");
    tl.to(items, {
  y: 0,
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  stagger: 0.2,
}, "-=1");
    

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
  <section className="mainservices" ref={sectionRef}>
      <div className="mainservices-container">

        {/* HEADER */}
      <div className="mainservices-header-wrapper" ref={headerRef}>
          <div className="mainservices-header-row">

            {/* LEFT BADGE */}
            <div className="mainservices-badge">
              <span className="mainservices-badge-dot"></span>
              Our Services
            </div>

            {/* RIGHT CONTENT */}
            <div className="mainservices-heading-column">
              <h2 className="mainservices-heading">
              Explore Our Complete Range of <br />
<span>Branding & Signage Solutions</span>
              </h2>

              <p className="mainservices-subtext">
               From advertising and signage to complete interior solutions, TSA Globe offers end-to-end services designed to elevate your brand visibility with quality, precision, and creativity.
              </p>
            </div>

          </div>
        </div>

        {/* MAIN CONTENT */}
       <div className="mainservices-content" ref={contentRef}>

          {/* LEFT IMAGE FRAME */}
<div className="mainservices-image">
  {serviceList.map((item, index) => (
    <img
      key={index}
      src={item.img}
      alt="service"
      className={`mainservices-img ${
        activeIndex === index ? "active" : ""
      }`}
    />
  ))}

  <div className="mainservices-overlay">
    <div className="tsa-card-text">
      <h4>{serviceList[activeIndex].title}</h4>
      <p>{serviceList[activeIndex].desc}</p>
    </div>
  </div>
</div>

          {/* RIGHT LIST */}
          <div className="mainservices-list">
            {serviceList.map((item, index) => (
<div
  key={index}
  className={`mainservices-item ${
    activeIndex === index ? "active" : ""
  }`}
  onMouseEnter={() => setActiveIndex(index)}
>
  <Link href={
    index === 0 ? "/services/advertisement-solutions" :
    index === 1 ? "/services/flex-printing" :
    index === 2 ? "/services/branding-print-materials" :
    index === 3 ? "/services/premium-signage" :
    index === 4 ? "/services/led-display" :
    "/services/interior-fitout"
  } className="mainservices-link">
    <div className="mainservices-item-left">
      <span className="mainservices-number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h4>{item.title}</h4>
    </div>

    <span className="mainservices-arrow">
      <FiArrowUpRight />
    </span>
  </Link>
</div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default MainServices;