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
import "./Flexprint.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FlexPrinting() {
  const faqs = [
    {
      q: "What is flex printing?",
      a: "Flex printing is a durable and cost-effective method used for banners, hoardings, and outdoor advertising.",
    },
    {
      q: "Do you provide custom sizes?",
      a: "Yes, we offer fully customized flex printing solutions based on your requirements.",
    },
    {
      q: "Is flex printing suitable for outdoor use?",
      a: "Yes, flex materials are weather-resistant and ideal for outdoor promotions.",
    },
    {
      q: "Do you handle installation?",
      a: "Yes, we provide end-to-end service including printing and installation.",
    },
  ];

  const [active, setActive] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔥 Banner
    gsap.from(".flex-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".flex-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Sidebar
    gsap.from(".flex-sol-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".flex-sol-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Main content
    gsap.from(".flex-sol-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".flex-sol-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Features
    gsap.from(".flex-sol-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".flex-sol-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Gallery
    gsap.from(".flex-sol-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".flex-sol-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Checklist
    gsap.from(".flex-sol-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".flex-sol-checklist",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // ✅ FAQ FIX (important)
    gsap.from(".faq-item", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".flex-sol-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <div className="flex-sol" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="flex-banner">
        <div className="flex-banner-overlay"></div>

        <div className="flex-banner-content">
          <h1>Flex Printing & Hoardings</h1>

          <div className="flex-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>Flex Printing & Hoardings</span>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN */}
      <section className="flex-sol-section">
        <div className="servicespage-container">

          <div className="flex-sol-grid">

            {/* SIDEBAR */}
            <div className="flex-sol-sidebar">

            <div className="flex-sol-box">
  <h3>Other Services</h3>

  <ul>
    <li>
      <Link href="/services/advertisement-solutions">
        Advertisement Solutions
      </Link>
    </li>

    <li className="active">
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

              {/* CTA */}
              <div className="flex-sol-cta">
                <div className="flex-sol-cta-overlay"></div>

                <div className="flex-sol-cta-content">
                  <img src="/images/tsa-logo.png" alt="Logo" />

                  <h4>Do You Need Help?</h4>

                  <a href="tel:+919888475608" className="flex-sol-phone">
                    +91 988847-5608
                  </a>

                  <p className="flex-sol-email">tsaglobe1@gmail.com</p>

                  <Link href="/contact" className="flex-sol-btn">
                    <FiPhoneCall />
                    Get a Call Back
                  </Link>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex-sol-content">

              <img src="/images/flex1.jpeg" alt="Flex Printing" />

              <h2>Flex Printing & Hoardings</h2>

            <p>
  Our flex printing and hoarding solutions are designed to deliver high-impact outdoor visibility for your brand. We create visually striking displays that capture attention instantly, making your message stand out in busy streets, highways, and commercial areas. From small-scale banners to large-format hoardings, our solutions are tailored to maximize exposure and strengthen your brand presence in competitive environments.
</p>

<p>
  We use high-quality materials and advanced printing technology to ensure vibrant colors, sharp details, and long-lasting performance. Our prints are weather-resistant, fade-proof, and built to withstand harsh outdoor conditions, ensuring your advertisement remains effective over time. With a focus on precision, durability, and visual appeal, we deliver solutions that not only attract attention but also build trust and credibility for your brand.
</p>

              {/* FEATURES */}
              <div className="flex-sol-features">

                <div className="flex-sol-feature">
                  <div className="flex-sol-icon"><FiMonitor /></div>
                  <div>
                    <h4>High-Quality Printing</h4>
                    <p>Sharp and vibrant flex prints for maximum impact.</p>
                  </div>
                </div>

                <div className="flex-sol-feature">
                  <div className="flex-sol-icon"><FiMap /></div>
                  <div>
                    <h4>Outdoor Hoardings</h4>
                    <p>Durable hoardings for high-traffic locations.</p>
                  </div>
                </div>

                <div className="flex-sol-feature">
                  <div className="flex-sol-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Brand Visibility</h4>
                    <p>Boost your brand presence with large-scale displays.</p>
                  </div>
                </div>

                <div className="flex-sol-feature">
                  <div className="flex-sol-icon"><FiLayers /></div>
                  <div>
                    <h4>Custom Sizes</h4>
                    <p>Flexible sizes and formats to suit your needs.</p>
                  </div>
                </div>

              </div>
              {/* 🔥 IMAGE ROW */}
<div className="flex-sol-gallery">
  <img src="/images/flex2.jpeg" alt="Flex Gallery 1" />
  <img src="/images/flex3.jpeg" alt="Flex Gallery 2" />
</div>

{/* 🔥 CONTENT BLOCK */}
<h3 className="flex-sol-subtitle">Professional Flex Printing Solutions</h3>

<p>
  Our flex printing services are designed to deliver powerful visual communication that captures attention instantly. Whether it’s banners, hoardings, or promotional displays, we ensure every design is crafted to make your brand stand out in crowded environments.
</p>

<p>
  We focus on combining high-resolution printing with creative layouts to ensure your message is clear, engaging, and memorable. From bold graphics to detailed designs, our solutions help businesses create a strong and lasting impression.
</p>

<p>
  With a deep understanding of outdoor advertising dynamics, we create solutions that are not only visually appealing but also strategically placed to maximize reach and effectiveness.
</p>

<h3 className="flex-sol-subtitle">Why Choose Our Flex Printing</h3>

<p>
  We deliver reliable, high-quality flex printing solutions backed by modern technology, durable materials, and expert craftsmanship to ensure maximum impact and long-term performance.
</p>

              {/* CHECKLIST */}
              <div className="flex-sol-checklist">
                <ul>
                  <li><span className="check-icon"><FiCheck /></span> Weather Resistant</li>
                  <li><span className="check-icon"><FiCheck /></span> Cost Effective</li>
                  <li><span className="check-icon"><FiCheck /></span> Large Format Printing</li>
                  <li><span className="check-icon"><FiCheck /></span> Custom Designs</li>
                </ul>

                <ul>
                  <li><span className="check-icon"><FiCheck /></span> Quick Turnaround</li>
                  <li><span className="check-icon"><FiCheck /></span> Durable Materials</li>
                  <li><span className="check-icon"><FiCheck /></span> High Resolution</li>
                  <li><span className="check-icon"><FiCheck /></span> Installation Support</li>
                </ul>
              </div>

              {/* FAQ */}
              <h3 className="flex-sol-faq-title">Frequently Asked Questions</h3>
              <div className="flex-sol-faq">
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