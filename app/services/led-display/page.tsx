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
import "./LedDisplay.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LedDisplay() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const faqs = [
    {
      q: "What are LED display systems?",
      a: "LED display systems are digital screens used to showcase advertisements, videos, and dynamic content.",
    },
    {
      q: "Can LED displays be used outdoors?",
      a: "Yes, our LED displays are designed for both indoor and outdoor environments with high brightness.",
    },
    {
      q: "Do you provide installation services?",
      a: "Yes, we offer complete setup, installation, and maintenance support.",
    },
    {
      q: "Can content be updated easily?",
      a: "Yes, content can be updated anytime remotely or via control systems.",
    },
  ];

  const [active, setActive] = useState<number | null>(0);
useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔥 Banner
    gsap.from(".led-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".led-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Sidebar
    gsap.from(".led-sol-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".led-sol-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Content
    gsap.from(".led-sol-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".led-sol-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Features
    gsap.from(".led-sol-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".led-sol-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Gallery
    gsap.from(".led-sol-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".led-sol-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Checklist
    gsap.from(".led-sol-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".led-sol-checklist",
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
        trigger: ".led-sol-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <div className="led-sol" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="led-banner">
        <div className="led-banner-overlay"></div>

        <div className="led-banner-content">
          <h1>LED & Display Systems</h1>

          <div className="led-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>LED & Display Systems</span>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN */}
      <section className="led-sol-section">
        <div className="servicespage-container">

          <div className="led-sol-grid">

            {/* SIDEBAR */}
            <div className="led-sol-sidebar">

              <div className="led-sol-box">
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

  <li className="active">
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
              <div className="led-sol-cta">
                <div className="led-sol-cta-overlay"></div>

                <div className="led-sol-cta-content">
                  <img src="/images/tsa-logo.png" alt="Logo" />
                  <h4>Do You Need Help?</h4>

                  <a href="tel:+919888475608" className="led-sol-phone">
                    +91 988847-5608
                  </a>

                  <p className="led-sol-email">tsaglobe1@gmail.com</p>

                  <Link href="/contact" className="led-sol-btn">
                    <FiPhoneCall />
                    Get a Call Back
                  </Link>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="led-sol-content">

              <img src="/images/led1.jpeg" alt="LED Display" />

              <h2>LED & Display Systems</h2>

              <p>
                Our LED and display systems are designed to deliver high-impact visual
                communication that captures attention instantly. From indoor digital
                screens to large outdoor LED walls, we provide solutions that enhance
                visibility and engagement.
              </p>

              <p>
                With advanced technology and high-resolution displays, we ensure your
                content looks vibrant, clear, and dynamic. Whether for advertising,
                branding, or information display, our systems help businesses stand out.
              </p>

              {/* FEATURES */}
              <div className="led-sol-features">

                <div className="led-sol-feature">
                  <div className="led-sol-icon"><FiMonitor /></div>
                  <div>
                    <h4>High Resolution</h4>
                    <p>Crystal-clear visuals for better engagement.</p>
                  </div>
                </div>

                <div className="led-sol-feature">
                  <div className="led-sol-icon"><FiMap /></div>
                  <div>
                    <h4>Indoor & Outdoor</h4>
                    <p>Suitable for all environments.</p>
                  </div>
                </div>

                <div className="led-sol-feature">
                  <div className="led-sol-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Dynamic Content</h4>
                    <p>Display videos, ads, and live updates.</p>
                  </div>
                </div>

                <div className="led-sol-feature">
                  <div className="led-sol-icon"><FiLayers /></div>
                  <div>
                    <h4>Custom Solutions</h4>
                    <p>Tailored display systems for your needs.</p>
                  </div>
                </div>

              </div>

              {/* 🔥 IMAGE ROW */}
              <div className="led-sol-gallery">
                <img src="/images/led2.jpeg" alt="LED 1" />
                <img src="/images/ledthree.jpeg" alt="LED 2" />
              </div>

              {/* 🔥 CONTENT */}
         <h3 className="led-sol-subtitle">Advanced Display Solutions</h3>
<p>
  We offer modern LED display solutions that help businesses communicate
  effectively with their audience using engaging visuals and real-time content.
  Our displays are designed to grab attention instantly, making them ideal for
  advertising, promotions, and brand storytelling across various industries.
</p>

<p>
  Our systems are built with cutting-edge technology to ensure exceptional
  brightness, clarity, and long-term durability. Whether it’s indoor digital
  screens, outdoor LED walls, retail displays, or large-scale installations,
  we provide complete end-to-end solutions. From design and customization to
  installation and support, we ensure your display system performs reliably
  while delivering a powerful visual impact.
</p>

              <h3 className="led-sol-subtitle">Why Choose Our Systems</h3>
              <p>
                We focus on delivering reliable, high-performance display systems that
                enhance visibility and improve customer engagement.
              </p>

              {/* CHECKLIST */}
              <div className="led-sol-checklist">
                <ul>
                  <li><span className="check-icon"><FiCheck /></span> High Brightness Displays</li>
                  <li><span className="check-icon"><FiCheck /></span> Energy Efficient</li>
                  <li><span className="check-icon"><FiCheck /></span> Long Lifespan</li>
                  <li><span className="check-icon"><FiCheck /></span> Custom Sizes</li>
                </ul>

                <ul>
                  <li><span className="check-icon"><FiCheck /></span> Easy Content Control</li>
                  <li><span className="check-icon"><FiCheck /></span> Indoor & Outdoor Use</li>
                  <li><span className="check-icon"><FiCheck /></span> Strong Build Quality</li>
                  <li><span className="check-icon"><FiCheck /></span> Professional Installation</li>
                </ul>
              </div>

              {/* FAQ */}
              <h3 className="led-sol-faq-title">Frequently Asked Questions</h3>

              <div className="led-sol-faq">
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