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
import "./PremiumSignage.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PremiumSignage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const faqs = [
    {
      q: "What is premium signage?",
      a: "Premium signage includes high-end signboards like acrylic, LED, and metal signage for modern branding.",
    },
    {
      q: "Do you offer custom designs?",
      a: "Yes, we create fully customized signage based on your brand identity.",
    },
    {
      q: "Are these suitable for outdoor use?",
      a: "Yes, our signage solutions are durable and weather-resistant.",
    },
    {
      q: "Do you provide installation?",
      a: "Yes, we provide complete installation services.",
    },
  ];

  const [active, setActive] = useState<number | null>(0);
useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔥 Banner
    gsap.from(".ps-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ps-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Sidebar
    gsap.from(".ps-sol-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ps-sol-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Content
    gsap.from(".ps-sol-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".ps-sol-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Features
    gsap.from(".ps-sol-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ps-sol-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Gallery
    gsap.from(".ps-sol-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ps-sol-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Checklist
    gsap.from(".ps-sol-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".ps-sol-checklist",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // ✅ FAQ FIX
    gsap.from(".faq-item", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ps-sol-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
  <div className="ps-sol" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="ps-banner">
        <div className="ps-banner-overlay"></div>

        <div className="ps-banner-content">
          <h1>Premium Signage Solutions</h1>

          <div className="ps-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>Premium Signage</span>
          </div>
        </div>
      </div>

      <section className="ps-sol-section">
        <div className="servicespage-container">

          <div className="ps-sol-grid">

            {/* SIDEBAR */}
            <div className="ps-sol-sidebar">
<div className="ps-sol-box">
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

    <li className="active">
      <Link href="/services/premium-signage">
        Premium Signage Solutions
      </Link>
    </li>

    <li>
      <Link href="/services/led-display">
        LED & Display Systems
      </Link>
    </li>

    <li>
      <Link href="/services/interior-fitout">
        Interior & Fit-Out Services
      </Link>
    </li>
  </ul>
</div>

              {/* CTA */}
              <div className="ps-sol-cta">
                <div className="ps-sol-cta-overlay"></div>

                <div className="ps-sol-cta-content">
                  <img src="/images/tsa-logo.png" alt="Logo" />
                  <h4>Do You Need Help?</h4>

                  <a href="tel:+919888475608" className="ps-sol-phone">
                    +91 988847-5608
                  </a>

                  <p className="ps-sol-email">tsaglobe1@gmail.com</p>

                  <Link href="/contact" className="ps-sol-btn">
                    <FiPhoneCall />
                    Get a Call Back
                  </Link>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="ps-sol-content">

              <img src="/images/sigangeone.jpeg" alt="Signage" />

           <h2>Premium Signage Solutions</h2>

<p>
  We design and manufacture high-quality premium signage solutions that significantly enhance your brand visibility and create a strong professional presence. Our signage is crafted using advanced materials such as acrylic, metal, and LED components to deliver a sleek, modern, and impactful look. Whether for retail stores, corporate offices, or commercial spaces, our designs are tailored to reflect your brand identity while ensuring maximum visual appeal and recognition.
</p>

<p>
  With a focus on durability and precision, our signage solutions are built to perform in both indoor and outdoor environments. We use weather-resistant materials, high-quality finishes, and expert fabrication techniques to ensure long-lasting performance without compromising on aesthetics. From concept and design to production and installation, we provide end-to-end solutions that help your business stand out in competitive environments.
</p>

              {/* FEATURES */}
              <div className="ps-sol-features">

                <div className="ps-sol-feature">
                  <div className="ps-sol-icon"><FiMonitor /></div>
                  <div>
                    <h4>Modern Designs</h4>
                    <p>Attractive and premium visual appeal.</p>
                  </div>
                </div>

                <div className="ps-sol-feature">
                  <div className="ps-sol-icon"><FiMap /></div>
                  <div>
                    <h4>Indoor & Outdoor</h4>
                    <p>Perfect for all environments.</p>
                  </div>
                </div>

                <div className="ps-sol-feature">
                  <div className="ps-sol-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Brand Impact</h4>
                    <p>Boost brand visibility instantly.</p>
                  </div>
                </div>

                <div className="ps-sol-feature">
                  <div className="ps-sol-icon"><FiLayers /></div>
                  <div>
                    <h4>Custom Build</h4>
                    <p>Tailored to your brand needs.</p>
                  </div>
                </div>

              </div>
              {/* 🔥 IMAGE ROW */}
<div className="ps-sol-gallery">
  <img src="/images/signagetwo.jpeg" alt="Signage 1" />
  <img src="/images/signagethree.jpeg" alt="Signage 2" />
</div>

{/* 🔥 CONTENT BLOCK */}
<h3 className="ps-sol-subtitle">Creative Signage Solutions</h3>
<p>
  We create visually striking signage solutions that elevate your brand presence
  and capture customer attention instantly. Our designs are crafted to make a
  lasting impression, helping your business stand out in competitive environments.
</p>

<p>
  Our approach combines innovative design, premium materials, and precise execution
  to deliver signage that reflects professionalism and modern aesthetics. Whether
  it’s retail signage, corporate branding, or illuminated displays, we ensure every
  element enhances your business identity.
</p>


<h3 className="ps-sol-subtitle">Why Choose Our Signage</h3>
<p>
  We focus on quality craftsmanship, durable materials, and impactful designs
  to ensure your signage stands out and delivers long-term value.
</p>

{/* 🔥 CHECKLIST */}
<div className="ps-sol-checklist">
  <ul>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Premium Material Quality
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Weather Resistant Design
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      High Visibility Finish
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Custom Design Options
    </li>
  </ul>

  <ul>
    <li>
      <span className="check-icon"><FiCheck /></span>
      LED & Illuminated Signage
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Indoor & Outdoor Use
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Professional Installation
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Long Lasting Performance
    </li>
  </ul>
</div>

              {/* FAQ */}
              <h3 className="ps-sol-faq-title">Frequently Asked Questions</h3>

              <div className="ps-sol-faq">
                {faqs.map((item, i) => (
                  <div key={i} className="faq-item">

                    <div
                      className="faq-question"
                      onClick={() => setActive(active === i ? null : i)}
                    >
                      <h4>{item.q}</h4>
                      <span className="faq-icon">{active === i ? "−" : "+"}</span>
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