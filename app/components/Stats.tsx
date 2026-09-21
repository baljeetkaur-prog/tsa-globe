"use client";

import React, { useEffect, useRef, useState } from "react";
import "./Stats.css";
import gsap from "gsap";

const statsData = [
  { 
    number: 2003, 
    suffix: "", 
    title: "Founded", 
    desc: "Established in 2003 with a vision to deliver high-quality signage and branding solutions." 
  },
  { 
    number: 10, 
    suffix: "K+", 
    title: "Projects Completed", 
    desc: "Successfully delivered 10,000+ projects including retail, commercial, and corporate branding solutions." 
  },
  { 
    number: 500, 
    suffix: "+", 
    title: "Happy Clients", 
    desc: "Trusted by hundreds of satisfied clients across corporate, retail, and local businesses." 
  },
  { 
    number: 23, 
    suffix: "+", 
    title: "Years of Experience", 
    desc: "Over two decades of expertise in signage, advertising, and interior solutions." 
  },
];
const Stats = () => {
  const [counts, setCounts] = useState(statsData.map(() => 0));
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  const cardsRef = useRef<HTMLDivElement[]>([]);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;

        // 👉 Start counter
        startAnimation();

        // 👉 GSAP animation
        gsap.set(cardsRef.current, {
          scale: 0.6,
          opacity: 0,
        });

        gsap.to(cardsRef.current, {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.2, // one by one
        });
      }
    },
    { threshold: 0.4 }
  );

  if (sectionRef.current) observer.observe(sectionRef.current);

  return () => observer.disconnect();
}, []);

  const startAnimation = () => {
    statsData.forEach((item, index) => {
      let start = 0;
      const end = item.number;
      const duration = 1500;
      const startTime = performance.now();

      const animate = (time: number) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const value = Math.floor(progress * end);

        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = value;
          return updated;
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    });
  };

  return (
    <section className="stats" ref={sectionRef}>
      <div className="stats-container">

        <div className="stats-grid">
          {statsData.map((item, index) => (
          <div
  className="stats-card"
  key={index}
  ref={(el) => {
    if (el) cardsRef.current[index] = el;
  }}
>
              <h2 className="stats-number">
                {counts[index]}
                {item.suffix}
              </h2>
              <div className="stats-divider"></div>
              <h4 className="stats-title">{item.title}</h4>
              <p className="stats-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="stats-brand">
          <h1 className="stats-brand-text">TSA GLOBE</h1>

          <div className="stats-brand-image">
            <img src="/images/signage1.png" alt="globe" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Stats;