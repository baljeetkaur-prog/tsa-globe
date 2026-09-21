"use client";

import Link from "next/link";
import "./Services.css";
import React, { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: "Advertisement Solutions", img: "/images/ads.png", desc: "Premium illuminated signage that enhances brand visibility day and night.", link: "/services/advertisement-solutions" },
  { title: "Flex Printing & Hoardings", img: "/images/flexprint.png", desc: "Tailor-made sign boards crafted with precision and high-quality materials for every business.", link: "/services/flex-printing" },
  { title: "Branding & Print Materials", img: "/images/printmaterial.jpeg", desc: "High-impact outdoor solutions including hoardings and large-scale displays.", link: "/services/branding-print-materials" },
  { title: "Premium Signage Solutions", img: "/images/premiumsignage.png", desc: "Transform your interiors with creative branding that reflects your identity.", link: "/services/premium-signage" },
  { title: "LED & Display Systems", img: "/images/led.png", desc: "Eye-catching glow signage designed to attract attention and increase footfall.", link: "/services/led-display" },
  { title: "Interior & Fit-Out Services", img: "/images/interior.jpeg", desc: "Expert guidance to help you choose the best signage solutions for your business.", link: "/services/interior-fitout" },
];

const ServicesPage = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

 useEffect(() => {
  const ctx = gsap.context(() => {

    // 🔹 BANNER CONTENT SLIDE FROM BOTTOM
    const bannerContent = document.querySelector(".servicespage-content") as HTMLElement;
    if (bannerContent) {
      gsap.from(bannerContent, {
        y: 50,        // start 50px below
        opacity: 0,   // start invisible
        duration: 1.2,
        ease: "power3.out",
      });
    }

    const headerBadge = document.querySelector(".servicespage-badge");
    const headerTitle = document.querySelector(".servicespage-heading-column h2");
    const headerText = document.querySelector(".servicespage-heading-column p");
    const cards = gsap.utils.toArray<HTMLElement>(".servicespage-card");
    const ctaBadge = document.querySelector(".servicespage-cta .servicespage-badge");
    const ctaTitle = document.querySelector(".servicespage-cta h2");
    const ctaText = document.querySelector(".servicespage-cta p");
    const ctaBtn = document.querySelector(".servicespage-cta-btn");

    // Set initial states
    gsap.set([headerBadge, headerTitle, headerText], { y: 50, opacity: 0 });
    gsap.set(cards, { y: 50, opacity: 0 });
    gsap.set([ctaBadge, ctaTitle, ctaText, ctaBtn], { y: 50, opacity: 0, scale: 0.95 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play reverse play reverse",
      }
    });

    // Header animation
    tl.to(headerBadge, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
      .to(headerTitle, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.5")
      .to(headerText, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.7");

    // Cards animation (one by one)
    tl.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2
    }, "-=0.5");

    // CTA animation
    tl.to(ctaBadge, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
      .to(ctaTitle, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
      .to(ctaText, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .to(ctaBtn, { scale: 1, y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6");

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <div className="servicespage" ref={sectionRef}>

      {/* BANNER */}
      <div className="servicespage-banner">
        <div className="servicespage-overlay"></div>
        <div className="servicespage-content">
          <h1>Our Services</h1>
          <div className="servicespage-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <span>Our Services</span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <section className="servicespage-header">
        <div className="servicespage-container">
          <div className="servicespage-header-row">
            <div className="servicespage-badge">
              <span className="servicespage-badge-dot"></span>
              What we offer
            </div>
            <div className="servicespage-heading-column">
              <h2 className="servicespage-heading">
                Crafting <span>Premium Services</span>
              </h2>
              <p className="servicespage-subtext">
                We provide high-quality signage and branding solutions designed to elevate your business identity and create lasting impressions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="servicespage-cards-section">
        <div className="servicespage-container">
          <div className="servicespage-cards">
            {services.map((service, index) => (
              <Link key={index} href={service.link} className="servicespage-card-link">
                <div className={`servicespage-card 
                  ${index === 1 ? "servicespage-card-tall" : ""} 
                  ${index === 4 ? "servicespage-card-small" : ""} 
                  ${index === 3 || index === 5 ? "servicespage-card-fill" : ""}`}>
                  <div className="servicespage-card-image">
                    <img src={service.img} alt={service.title} />
                    <span className="servicespage-card-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="servicespage-card-content">
                    <h4>{service.title}</h4>
                    <p>{service.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="servicespage-cta">
        <div className="servicespage-cta-overlay"></div>
        <div className="servicespage-cta-content">
          <div className="servicespage-badge">
            <span className="servicespage-badge-dot"></span>
            Let’s Work Together
          </div>
          <h2 className="servicespage-heading">
            Ready to Elevate <span>Your Brand?</span>
          </h2>
          <p className="servicespage-subtext">
            Partner with us to create stunning signage and branding solutions that leave a lasting impression on your audience.
          </p>
          <Link href="/enquire-now" className="servicespage-cta-btn">
            Get in Touch
            <span className="servicespage-cta-btn-icon">
              <FiArrowUpRight className="servicespage-cta-btn-arrow" />
            </span>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;