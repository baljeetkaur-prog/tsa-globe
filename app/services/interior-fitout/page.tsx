"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FiMonitor,
  FiMap,
  FiTrendingUp,
  FiLayers,
  FiPhoneCall,
  FiCheck,
} from "react-icons/fi";
import "./InteriorFitout.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function InteriorFitout() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const faqs = [
    {
      q: "What is interior fit-out?",
      a: "Interior fit-out involves designing and completing interior spaces to make them functional and visually appealing.",
    },
    {
      q: "Do you handle commercial projects?",
      a: "Yes, we provide fit-out solutions for offices, retail stores, and commercial spaces.",
    },
    {
      q: "Can you customize designs?",
      a: "Absolutely, we tailor every design based on your brand and space requirements.",
    },
    {
      q: "Do you provide end-to-end service?",
      a: "Yes, from planning and design to execution and finishing.",
    },
  ];

  const [active, setActive] = useState<number | null>(0);
useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔥 Banner
    gsap.from(".fitout-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fitout-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Sidebar
    gsap.from(".fitout-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fitout-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Content
    gsap.from(".fitout-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".fitout-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Features
    gsap.from(".fitout-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fitout-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Gallery
    gsap.from(".fitout-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fitout-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Checklist
    gsap.from(".fitout-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".fitout-checklist",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // ✅ FAQ (fixed)
    gsap.from(".faq-item", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fitout-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
  <div className="fitout" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="fitout-banner">
        <div className="fitout-banner-overlay"></div>

        <div className="fitout-banner-content">
          <h1>Interior & Fit-Out Services</h1>

      <div className="fitout-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>Interior Fitout</span>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN */}
      <section className="fitout-section">
        <div className="fitout-container">

          <div className="fitout-grid">

            {/* SIDEBAR */}
            <div className="fitout-sidebar">

              <div className="fitout-box">
                <h3>Other Services</h3>

       <ul>
  <li>
    <Link href="/services/advertisement-solutions">
      Advertisement Solutions
    </Link>
  </li>

  <li>
    <Link href="/services/flex-printing">
      Flex Printing & Hoardings
    </Link>
  </li>

  <li>
    <Link href="/services/branding-print-materials">
      Branding & Print Materials
    </Link>
  </li>

  <li>
    <Link href="/services/premium-signage">
      Premium Signage Solutions
    </Link>
  </li>

  <li>
    <Link href="/services/led-display">
      LED & Display Systems
    </Link>
  </li>

  <li className="active">
    <Link href="/services/interior-fitout">
      Interior & Fit-Out Services
    </Link>
  </li>
</ul>
              </div>

              {/* CTA */}
              <div className="fitout-cta">
                <div className="fitout-cta-overlay"></div>

                <div className="fitout-cta-content">
                  <img src="/images/tsa-logo.png" alt="Logo" />

                  <h4>Do You Need Help?</h4>

                  <a href="tel:+919888475608" className="fitout-phone">
                    +91 988847-5608
                  </a>

                  <p className="fitout-email">tsaglobe1@gmail.com</p>

                  <Link href="/contact" className="fitout-btn">
                    <FiPhoneCall className="btn-icon" />
                    Get a Call Back
                  </Link>
                </div>
              </div>

            </div>

            {/* CONTENT */}
            <div className="fitout-content">

              <img src="/images/interior1.jpeg" alt="Interior Fitout" />

              <h2>Interior & Fit-Out Services</h2>

          <p>
  Our team works closely with clients to understand their vision, brand identity,
  and functional requirements, ensuring every detail aligns with their goals.
  From space planning and material selection to lighting and finishing, we
  deliver solutions that are both practical and aesthetically appealing.
</p>

<p>
  We combine creativity with precision to create environments that enhance
  productivity, improve customer experience, and reflect a strong brand presence.
  With a focus on timely delivery and cost-effective execution, we ensure a
  seamless experience from start to finish.
</p>

              {/* FEATURES */}
              <div className="fitout-features">

                <div className="fitout-feature">
                  <div className="fitout-icon"><FiMonitor /></div>
                  <div>
                    <h4>Modern Designs</h4>
                    <p>Stylish and contemporary interior solutions.</p>
                  </div>
                </div>

                <div className="fitout-feature">
                  <div className="fitout-icon"><FiMap /></div>
                  <div>
                    <h4>Space Planning</h4>
                    <p>Efficient layout and utilization of space.</p>
                  </div>
                </div>

                <div className="fitout-feature">
                  <div className="fitout-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Brand Identity</h4>
                    <p>Interiors aligned with your brand image.</p>
                  </div>
                </div>

                <div className="fitout-feature">
                  <div className="fitout-icon"><FiLayers /></div>
                  <div>
                    <h4>Turnkey Projects</h4>
                    <p>Complete end-to-end fit-out services.</p>
                  </div>
                </div>

              </div>

              {/* GALLERY */}
              <div className="fitout-gallery">
                <img src="/images/interior2.jpeg" />
                <img src="/images/interior3.jpeg" />
              </div>
              <h3 className="fitout-subtitle">Professional Interior Solutions</h3>

<p>
  Our interior fit-out services are designed to create spaces that are not only
  visually appealing but also highly functional. We focus on blending modern
  design concepts with practical layouts to ensure every space is optimized for
  comfort, efficiency, and usability.
</p>

<p>
  From initial planning to final execution, our team ensures a smooth and
  hassle-free process. We carefully select materials, finishes, and design
  elements that reflect your brand identity while maintaining durability and
  long-term value.
</p>

<p>
  Whether you are designing a corporate office, retail outlet, or commercial
  environment, our solutions are tailored to enhance both aesthetics and
  performance, leaving a lasting impression on clients and customers.
</p>

         <h3 className="fitout-subtitle">Why Choose Our Services</h3>
         <p>
  We are committed to delivering high-quality interior solutions with a focus on
  precision, creativity, and client satisfaction. Our experienced team ensures
  every project is completed with attention to detail and within the agreed
  timeline.
</p>

              <div className="fitout-checklist">
                <ul>
                  <li><span className="check-icon"><FiCheck /></span>Customized Designs</li>
                  <li><span className="check-icon"><FiCheck /></span>Premium Materials</li>
                  <li><span className="check-icon"><FiCheck /></span>Timely Delivery</li>
                </ul>

                <ul>
                  <li><span className="check-icon"><FiCheck /></span>Expert Team</li>
                  <li><span className="check-icon"><FiCheck /></span>Modern Finishes</li>
                  <li><span className="check-icon"><FiCheck /></span>Affordable Pricing</li>
                </ul>
              </div>

              {/* FAQ */}
              <h3 className="fitout-faq-title">FAQs</h3>

              <div className="fitout-faq">
                {faqs.map((item, i) => (
                  <div key={i} className="faq-item">

                    <div
                      className="faq-question"
                      onClick={() => setActive(active === i ? null : i)}
                    >
                      <h4>{item.q}</h4>
                      <span className="faq-icon">
                        {active === i ? "−" : "+"}
                      </span>
                    </div>

                    <div className={`faq-answer-wrapper ${active === i ? "open" : ""}`}>
                      <p className="faq-answer">{item.a}</p>
                    </div>

                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}