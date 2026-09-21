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
import "./Branding.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function BrandingPrintMaterials() {
  const faqs = [
    {
      q: "What branding materials do you provide?",
      a: "We provide brochures, business cards, flyers, posters, catalogs, and more."
    },
    {
      q: "Can you design custom branding materials?",
      a: "Yes, we offer fully customized designs based on your brand identity."
    },
    {
      q: "Do you offer bulk printing?",
      a: "Yes, we provide cost-effective bulk printing solutions."
    },
    {
      q: "What is the turnaround time?",
      a: "Turnaround depends on quantity and design, but we ensure timely delivery."
    }
  ];

  const [active, setActive] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔥 Banner
    gsap.from(".brand-banner-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".brand-banner",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Sidebar
    gsap.from(".brand-sol-sidebar > div", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".brand-sol-sidebar",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Main Content
    gsap.from(".brand-sol-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".brand-sol-content",
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Features
    gsap.from(".brand-sol-feature", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".brand-sol-features",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Gallery
    gsap.from(".brand-sol-gallery img", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".brand-sol-gallery",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    // 🔥 Checklist
    gsap.from(".brand-sol-checklist li", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".brand-sol-checklist",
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
        trigger: ".brand-sol-faq",
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
   <div className="brand-sol" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="brand-banner">
        <div className="brand-banner-overlay"></div>

        <div className="brand-banner-content">
          <h1>Branding & Print Materials</h1>

          <div className="brand-banner-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <Link href="/services">Services</Link>
            <span> &gt; </span>
            <span>Branding & Print Materials</span>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN SECTION */}
      <section className="brand-sol-section">
        <div className="servicespage-container">

          <div className="brand-sol-grid">

            {/* SIDEBAR */}
            <div className="brand-sol-sidebar">

             <div className="brand-sol-box">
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

    <li className="active">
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
              <div className="brand-sol-cta">
                <div className="brand-sol-cta-overlay"></div>

                <div className="brand-sol-cta-content">
                  <img src="/images/tsa-logo.png" alt="Logo" />

                  <h4>Do You Need Help?</h4>

                  <a href="tel:+919888475608" className="brand-sol-phone">
                    +91 988847-5608
                  </a>

                  <p className="brand-sol-email">tsaglobe1@gmail.com</p>

                  <Link href="/contact" className="brand-sol-btn">
                    <FiPhoneCall className="btn-icon" />
                    Get a Call Back
                  </Link>
                </div>
              </div>

            </div>

            {/* 🔥 RIGHT CONTENT */}
            <div className="brand-sol-content">

              <img src="/images/branding1.jpeg" alt="Branding Materials" />

              <h2>Branding & Print Materials</h2>

              <p>
                Our branding and print solutions help businesses create a strong
                visual identity that leaves a lasting impression. We combine
                creative design with high-quality printing to deliver impactful
                brand materials.
              </p>

              <p>
                From business cards to large promotional materials, we ensure
                consistency in design and messaging across all platforms.
              </p>

              {/* FEATURES */}
              <div className="brand-sol-features">

                <div className="brand-sol-feature">
                  <div className="brand-sol-icon"><FiMonitor /></div>
                  <div>
                    <h4>Creative Designs</h4>
                    <p>Modern and eye-catching branding concepts.</p>
                  </div>
                </div>

                <div className="brand-sol-feature">
                  <div className="brand-sol-icon"><FiMap /></div>
                  <div>
                    <h4>Print Solutions</h4>
                    <p>High-quality printing for all materials.</p>
                  </div>
                </div>

                <div className="brand-sol-feature">
                  <div className="brand-sol-icon"><FiTrendingUp /></div>
                  <div>
                    <h4>Brand Growth</h4>
                    <p>Enhance brand recognition and trust.</p>
                  </div>
                </div>

                <div className="brand-sol-feature">
                  <div className="brand-sol-icon"><FiLayers /></div>
                  <div>
                    <h4>Complete Branding</h4>
                    <p>From concept to final production.</p>
                  </div>
                </div>

              </div>

              {/* GALLERY */}
              <div className="brand-sol-gallery">
                <img src="/images/branding2.jpeg" alt="Gallery 1" />
                <img src="/images/branding3.jpeg" alt="Gallery 2" />
              </div>

              {/* CONTENT */}
              <h3 className="brand-sol-subtitle">Professional Branding Solutions</h3>

              <p>
                We create consistent branding materials that reflect your
                company’s values and identity across all platforms.
              </p>

              <p>
                Whether it’s brochures, catalogs, or promotional materials, we
                ensure quality and precision in every detail.
              </p>

              <h3 className="brand-sol-subtitle">Why Choose Our Services</h3>

              {/* CHECKLIST */}
              <div className="brand-sol-checklist">
                <ul>
                  <li><span className="check-icon"><FiCheck /></span> Premium Print Quality</li>
                  <li><span className="check-icon"><FiCheck /></span> Custom Designs</li>
                  <li><span className="check-icon"><FiCheck /></span> Fast Delivery</li>
                  <li><span className="check-icon"><FiCheck /></span> Affordable Pricing</li>
                </ul>

                <ul>
                  <li><span className="check-icon"><FiCheck /></span> Brand Consistency</li>
                  <li><span className="check-icon"><FiCheck /></span> Bulk Printing</li>
                  <li><span className="check-icon"><FiCheck /></span> Modern Designs</li>
                  <li><span className="check-icon"><FiCheck /></span> Expert Team</li>
                </ul>
              </div>

              {/* FAQ */}
              <h3 className="brand-sol-faq-title">Frequently Asked Questions</h3>

              <div className="brand-sol-faq">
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