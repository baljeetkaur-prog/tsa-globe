"use client";

import Link from "next/link";
import React from "react";
import { FiMonitor, FiMap, FiTrendingUp, FiLayers, FiPhoneCall, FiCheck } from "react-icons/fi";
import "./AdvSol.css";
import { useState } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AdvertisementSolutions() {
  const faqs = [
  {
    q: "What types of advertising do you offer?",
    a: "We offer digital, outdoor, print, and transit advertising solutions."
  },
  {
    q: "Can I customize my advertising campaign?",
    a: "Yes, all campaigns are tailored based on your business goals."
  },
  {
    q: "Do you provide design services?",
    a: "Yes, we provide complete creative design support for all campaigns."
  },
  {
    q: "How do you measure campaign success?",
    a: "We track engagement, reach, and performance metrics to evaluate results."
  }
];
const [active, setActive] = useState<number | null>(0);
const sectionRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  const ctx = gsap.context(() => {

    // Banner
    gsap.from(".adv-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".adv-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // Sidebar
    gsap.from(".adv-sol-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".adv-sol-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // Main content
    gsap.from(".adv-sol-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".adv-sol-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // Features
    gsap.from(".adv-sol-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".adv-sol-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // Gallery
    gsap.from(".adv-sol-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".adv-sol-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // Checklist
    gsap.from(".adv-sol-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".adv-sol-checklist",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // ✅ FAQ (separate trigger)
    gsap.from(".faq-item", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".adv-sol-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);
  return (
  <div className="adv-sol" ref={sectionRef}>

      {/* 🔥 BANNER (SAME STYLE AS SERVICES PAGE) */}
      <div className="adv-banner">
        <div className="adv-banner-overlay"></div>

        <div className="adv-banner-content">
          <h1>Advertisement Solutions</h1>

          <div className="adv-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>Advertisement Solutions</span>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN SECTION */}
      <section className="adv-sol-section">
        <div className="servicespage-container">

          <div className="adv-sol-grid">

        <div className="adv-sol-sidebar">

  {/* EXISTING BOX */}
  <div className="adv-sol-box">
    <h3>Other Services</h3>

<ul>
  <li className="active">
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

  <li>
    <Link href="/services/interior-fitout">
      Interior & Fit-Out Services
    </Link>
  </li>
</ul>
  </div>

  {/* 🔥 NEW CTA BOX */}
  <div className="adv-sol-cta">
    <div className="adv-sol-cta-overlay"></div>

    <div className="adv-sol-cta-content">
      <img src="/images/tsa-logo.png" alt="Logo" />

      <h4>Do You Need Help?</h4>

      <a href="tel:+919888475608" className="adv-sol-phone">
        +91 988847-5608
      </a>

      <p className="adv-sol-email">tsaglobe1@gmail.com</p>

   <Link href="/contact" className="adv-sol-btn">
  <FiPhoneCall className="btn-icon" />
  Get a Call Back
</Link>
    </div>
  </div>

</div>

            {/* 🔥 RIGHT CONTENT */}
            <div className="adv-sol-content">

              {/* IMAGE */}
              <img src="/images/adv1.jpeg" alt="Advertisement Solutions" />

              {/* HEADING */}
              <h2>Advertisement Solutions</h2>

              {/* PARA */}
           <p>
  Our Advertisement Solutions are designed to maximize your brand visibility
  and attract the right audience. We combine creativity with strategic
  placement to ensure your business stands out in a competitive market.
</p>

<p>
  From concept development to execution, we focus on delivering impactful campaigns
  that align with your brand identity and business goals. Whether it’s outdoor media,
  digital displays, or integrated marketing strategies, our solutions are tailored to
  create lasting impressions and drive measurable results.
</p>

              {/* 🔥 FEATURES GRID */}
              <div className="adv-sol-features">

                <div className="adv-sol-feature">
                  <div className="adv-sol-icon"><FiMonitor /></div>
                  <div>
                    <h4>Digital Displays</h4>
                    <p>High-quality LED and screen-based advertising solutions.</p>
                  </div>
                </div>

                <div className="adv-sol-feature">
                  <div className="adv-sol-icon"><FiMap /></div>
                  <div>
                    <h4>Outdoor Campaigns</h4>
                    <p>Strategic hoardings and billboard placements.</p>
                  </div>
                </div>

                <div className="adv-sol-feature">
                  <div className="adv-sol-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Brand Growth</h4>
                    <p>Designed to increase reach and customer engagement.</p>
                  </div>
                </div>

                <div className="adv-sol-feature">
                  <div className="adv-sol-icon"><FiLayers /></div>
                  <div>
                    <h4>Multi-Channel Ads</h4>
                    <p>Combine print, digital, and transit advertising.</p>
                  </div>
                </div>

              </div>
              

         
            {/* 🔥 IMAGE ROW */}
<div className="adv-sol-gallery">
  <img src="/images/adv2.jpeg" alt="Gallery 1" />
  <img src="/images/adv3.jpeg" alt="Gallery 2" />
</div>

{/* 🔥 CONTENT BLOCK */}
<h3 className="adv-sol-subtitle">Creative Advertising Solutions</h3>
<p>
  We provide innovative and result-driven advertising strategies that help
  businesses capture attention and convert audiences into loyal customers.
</p>

<p>
  Our approach focuses on understanding your brand, target audience, and market trends to create campaigns that truly resonate. From digital advertising and social media promotions to targeted campaigns and brand storytelling, we ensure every strategy is aligned with your business goals.
</p>

<p>
  By combining creativity with data-driven insights, we craft solutions that not only increase visibility but also drive measurable growth. Whether you're looking to build brand awareness, generate leads, or boost conversions, our tailored advertising solutions are designed to deliver impactful and lasting results.
</p>

<h3 className="adv-sol-subtitle">Why Choose Our Services</h3>
<p>
  Our team focuses on delivering impactful campaigns using modern tools,
  strategic placements, and creative storytelling to maximize ROI.
</p>

{/* 🔥 CHECKLIST */}
<div className="adv-sol-checklist">
  <ul>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Targeted Audience Reach
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Cost-Effective Campaigns
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      High Visibility Locations
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Creative Design Support
    </li>
  </ul>

  <ul>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Multi-Platform Marketing
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Brand Awareness Growth
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Custom Advertising Plans
    </li>
    <li>
      <span className="check-icon"><FiCheck /></span>
      Performance Tracking
    </li>
  </ul>
</div>

{/* 🔥 FAQ */}
<h3 className="adv-sol-faq-title">Frequently Asked Questions</h3>

<div className="adv-sol-faq">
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

<div
  className={`faq-answer-wrapper ${active === i ? "open" : ""}`}
>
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