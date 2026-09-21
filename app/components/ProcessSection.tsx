"use client";

import React from "react";
import "./ProcessSection.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const processData = [
  {
    title: "Requirement Analysis",
    img: "/images/process1.png",
    desc: "We understand your brand, location, and requirements to plan the perfect signage or branding solution.",
  },
  {
    title: "Design & Concept",
    img: "/images/design.png",
    desc: "Our team creates creative concepts and visual designs that align with your brand identity and goals.",
  },
  {
    title: "Production",
    img: "/images/production.png",
    desc: "Using premium materials and advanced techniques, we manufacture high-quality signage with precision.",
  },
  {
    title: "Installation & Delivery",
    img: "/images/final_installation.png",
    desc: "We ensure seamless installation and timely delivery, giving your brand a strong and lasting visual impact.",
  },
  
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
const cardsRef = useRef<HTMLDivElement[]>([]);
useEffect(() => {
  const ctx = gsap.context(() => {

    const cards = cardsRef.current;

    // 👉 Select header elements
    const badge = document.querySelector(".processsec-badge");
    const heading = document.querySelector(".processsec-heading");
    const text = document.querySelector(".processsec-right p");

    // 👉 Initial states
    gsap.set([badge, heading, text], {
      y: 60,
      opacity: 0,
    });

    gsap.set(cards, {
      opacity: 0,
      scale: 0.9,
    });

    // 👉 Timeline (IMPORTANT)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    // HEADER animation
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
      ease: "power2.out",
    }, "-=0.5");

    tl.to(text, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    }, "-=0.6");

    // CARDS animation (your existing one, but inside timeline)
    tl.to(cards, {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.25,
    }, "-=0.4");

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
  <section className="processsec" ref={sectionRef}>
      <div className="processsec-container">

        {/* HEADER */}
        <div className="processsec-header">

          {/* LEFT */}
          <div className="processsec-left">
            <div className="processsec-badge">
              <span className="processsec-dot"></span>
             Our Process
            </div>

            <h2 className="processsec-heading">
            A streamlined <span>signage process</span> for impactful results.
            </h2>
          </div>

          {/* RIGHT */}
          <div className="processsec-right">
            <p>
          From concept to installation, our process is built to deliver precision, quality, and consistency. We combine creativity with technical expertise to ensure every project reflects your brand perfectly.
            </p>
          </div>

        </div>

        {/* CARDS */}
        <div className="processsec-cards">
          {processData.map((item, index) => (
      <div
  className={`processsec-card processsec-card-${index}`}
  key={index}
  ref={(el) => {
    if (el) cardsRef.current[index] = el;
  }}
>
              
              <img src={item.img} alt={item.title} />

              <div className="processsec-card-content">
                <h4>
                  <span>{String(index + 1).padStart(2, "0")}</span>.
                  {item.title}
                </h4>

                <p>{item.desc}</p>
              </div>

              <div className="processsec-big-number">
                {String(index + 1).padStart(2, "0")}
              </div>

            </div>
          ))}
        </div>

        {/* FOOTER TEXT */}
 <div className="processsec-footer">
  <p>Delivering excellence in every project.</p>
  <Link href="/enquire-now" className="processsec-footer-link">
    Start your project today
  </Link>
</div>

      </div>
    </section>
  );
};

export default ProcessSection;