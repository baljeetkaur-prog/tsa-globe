"use client";

import Link from "next/link";
import "./About.css";
import { FiArrowUpRight, FiSend } from "react-icons/fi";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Head from "next/head";


const AboutPage = () => {
  const expRef = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLHeadingElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    // 🔹 BANNER CONTENT SLIDE FROM BOTTOM
    const bannerContent = document.querySelector(".mainabout-content") as HTMLElement;
    if (bannerContent) {
      gsap.from(bannerContent, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    }

    // EXPERIENCE NUMBER
    const expObj = { val: 0 };
    gsap.to(expObj, {
      val: 23,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: expRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.innerText = Math.floor(expObj.val).toString();
        }
      },
    });

    // MAIN TIMELINE (ABOUT LEFT/RIGHT)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    tl.from(".mainabout-left", { x: -100, opacity: 0, duration: 1.2, ease: "power2.out" })
      .from(".mainabout-right", { x: 100, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=0.8");

    // 🔹 HISTORY TIMELINE ITEMS
    (gsap.utils.toArray(".abouthistory-item") as HTMLElement[]).forEach((item, i) => {
      gsap.from(item, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });

    // MISSION/VISION/VALUES CARDS
    gsap.utils.toArray<HTMLElement>(".aboutmv-card").forEach((card, i) => {
      gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });

    // CTA CONTENT
    const ctaContent = document.querySelector(".aboutcta-content") as HTMLElement;
    if (ctaContent) {
      gsap.from(ctaContent, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaContent,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // 🔹 DIRECTOR SECTION ANIMATION
    const directorLeft = document.querySelector(".aboutdirector-left") as HTMLElement;
    const directorRight = document.querySelector(".aboutdirector-right") as HTMLElement;
    if (directorLeft && directorRight) {
      gsap.from(directorLeft, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: directorLeft,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(directorRight, {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: directorRight,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // 🔹 TEAM SECTION ANIMATION
    gsap.utils.toArray<HTMLElement>(".aboutteam-card").forEach((card, i) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <>
      <Head>
        <title>About TSA Globe | Premium Signage & Branding Solutions</title>
        <meta name="description" content="Learn about TSA Globe, a leader in signage, branding, and advertising solutions. Discover our mission, vision, values, and journey since 2003." />
        <meta name="keywords" content="TSA Globe, signage solutions, branding solutions, LED displays, advertising, hoardings, creative signage, premium signage" />
      </Head>
    <div className="mainabout" ref={sectionRef}>

      {/* 🔥 BANNER */}
      <div className="mainabout-banner">
        <div className="mainabout-overlay"></div>
        <div className="mainabout-content">
          <h1>About Us</h1>
          <div className="mainabout-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* 🔥 ABOUT SECTION */}
      <div className="mainabout-section">
        <div className="mainabout-bg"></div>
        <div className="mainabout-container">

          {/* LEFT SIDE */}
          <div className="mainabout-left">
            <div className="mainabout-header">
              <div className="mainabout-badge">
                <span className="mainabout-badge-dot"></span>
                Started in 2003
              </div>
               <h2 className="mainabout-heading">
      We Craft <span>Signage & Branding Solutions</span> That Elevate Your Brand
    </h2>
            </div>

            {/* EXPERIENCE */}
            <div className="mainabout-exp-row" ref={expRef}>
              <div className="mainabout-exp">
                <h1 ref={numberRef}>0</h1>
                <span>Years of Experience</span>
              </div>
              <div className="mainabout-smallimg">
                <img src="/images/office.png" alt="About small" />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="mainabout-right">
            <img src="/images/office2.png" alt="About main" />
            <p>
    At TSA Globe, we specialize in premium signage solutions that define and elevate your brand presence. 
    From 3D LED letters and neon signs to flex printing, hoardings, and branding materials, we deliver creative solutions with precision and quality.  
    Our expertise extends to LED & display systems, as well as interior and exterior fit-outs, ensuring every project makes a lasting impression.  
    We combine innovation, craftsmanship, and technology to create impactful environments that engage, inspire, and showcase your brand identity.
  </p>
            <Link href="/contact">
              <button className="mainabout-btn">
                Contact Us
                <span className="mainabout-btn-icon">
                  <FiArrowUpRight className="mainabout-btn-arrow" />
                </span>
              </button>
            </Link>
          </div>

        </div>
      </div>

      <div className="mainabout-video">
        <video src="/images/signage-making.mp4" autoPlay muted loop playsInline />
      </div>

      {/* 🔥 HISTORY SECTION */}
     <section className="abouthistory">
  <div className="abouthistory-container">
    <div className="abouthistory-header-row">
      <div className="abouthistory-badge">
        <span className="abouthistory-badge-dot"></span>
        Our Journey
      </div>
      <div className="abouthistory-heading-column">
        <h2 className="abouthistory-heading">
          Our History Is Full Of <span>Key Milestones and Achievements</span>
        </h2>
      </div>
    </div>

    <div className="abouthistory-timeline">
      {[
        { year: "2003", text: "Founded TSA Globe with a vision to deliver premium signage and branding solutions." },
        { year: "2008", text: "Expanded into advertising solutions, flex printing, and hoardings, gaining strong client trust." },
        { year: "2013", text: "Delivered major commercial projects across signage, LED displays, and branding materials." },
        { year: "2018", text: "Adopted modern technologies for LED & display systems and innovative interior/exterior fit-outs." },
        { year: "2023", text: "Reached new milestones with premium clients, establishing expertise in large-scale projects." },
        { year: "2026", text: "Continuing to lead the industry with creative signage, advertising, and comprehensive branding solutions." },
      ].map((item, index) => (
        <div className="abouthistory-item" key={index}>
          <div className="abouthistory-dot"></div>
          <h4>{item.year}</h4>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* 🔥 DIRECTOR SECTION */}
{/* 🔥 DIRECTOR SECTION */}
<section className="aboutdirector">
  <div className="aboutdirector-container">

    {/* HEADER ROW */}
    <div className="aboutdirector-header-row">
      <div className="aboutdirector-badge">
        <span className="aboutdirector-badge-dot"></span>
        Leadership
      </div>

      <div className="aboutdirector-heading-column">
        <h2 className="aboutdirector-heading">
          Meet Our <span>Founder & Managing Director</span>
        </h2>
      </div>
    </div>

    {/* CONTENT GRID */}
    <div className="aboutdirector-content">

      {/* LEFT IMAGE */}
      <div className="aboutdirector-left">
        <img src="/images/founder.png" alt="Managing Director" />
      </div>

      {/* RIGHT TEXT */}
      <div className="aboutdirector-right">
        <h3 className="aboutdirector-name">Mr. Iqbal Singh</h3>
        <p>
          Mr. Iqbal Singh, the visionary behind TSA Globe, has been leading the company since its inception, shaping it into a trusted name in signage, branding, and advertising solutions.
        </p>

        <p>
          With deep expertise in premium signage, LED displays, flex printing, branding materials, and interior/exterior fit-outs, he has guided the team in delivering innovative and high-impact visual solutions that elevate client brands.
        </p>

        <p>
          Known for combining creativity with strategic insight, Mr. Singh fosters a culture of collaboration, quality, and innovation. His leadership ensures every project meets the highest standards, driving the company forward as a leader in design, branding, and signage excellence.
        </p>
      </div>

    </div>
  </div>
</section>
{/* 🔥 TEAM SECTION */}
<section className="aboutteam">
  <div className="aboutteam-container">

    {/* HEADER */}
    <div className="aboutteam-header-row">
      <div className="aboutteam-badge">
        <span className="aboutteam-badge-dot"></span>
        Our Team
      </div>

      <div className="aboutteam-heading-column">
        <h2 className="aboutteam-heading">
          Meet Our <span>Dedicated Team</span>
        </h2>
      </div>
    </div>

    {/* TEAM CARDS */}
    <div className="aboutteam-cards">

      {/* CARD 1 */}
      <div className="aboutteam-card">
        <img src="/images/team1.jpeg" alt="Gurinder Singh" />
        <div className="aboutteam-card-content">
          <h3>Gurinder Singh</h3>
          <span className="aboutteam-role">General Operations Manager</span>

          <p>
            Gurinder Singh ensures the smooth execution of all projects, overseeing operations across signage, LED displays, advertising, and branding solutions. His focus on efficiency and precision guarantees that every task meets our high-quality standards.
          </p>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="aboutteam-card">
        <img src="/images/team2.jpeg" alt="Jasmeen Kaur" />
        <div className="aboutteam-card-content">
          <h3>Jasmeen Kaur</h3>
          <span className="aboutteam-role">Customer Relationship Manager</span>

          <p>
            Jasmeen Kaur is responsible for nurturing strong client relationships across all our services, including signage, branding, and advertising solutions. She ensures seamless communication and understanding of client requirements.
          </p>

        </div>
      </div>

    </div>
  </div>
</section>

      {/* 🔥 MISSION VISION SECTION */}
    <section className="aboutmv">
  <div className="aboutmv-overlay"></div>
  <div className="aboutmv-container">

    {/* HEADER ROW */}
    <div className="aboutmv-header-row">
      <div className="aboutmv-badge">
        <span className="aboutmv-badge-dot"></span>
        Our Philosophy
      </div>
      <div className="aboutmv-heading-column">
        <h2 className="aboutmv-heading">
          Driven By Purpose, Built With <span>Vision & Values</span>
        </h2>
      </div>
    </div>

    {/* CARDS */}
    <div className="aboutmv-cards">
      <div className="aboutmv-card">
        <h3>Our Mission</h3>
        <p>
          To craft impactful signage, branding, and advertising solutions that elevate businesses and create memorable experiences through innovation, design excellence, and precision execution.
        </p>
      </div>

      <div className="aboutmv-card">
        <h3>Our Vision</h3>
        <p>
          To be a leading name in creative signage, branding, and display solutions by continually evolving with industry trends, delivering premium projects, and inspiring excellence in every space we touch.
        </p>
      </div>

      <div className="aboutmv-card">
        <h3>Our Values</h3>
        <p>
          Quality, integrity, creativity, and commitment guide every project. We strive for excellence in design and execution, ensuring our clients’ brands are showcased with lasting impact and professionalism.
        </p>
      </div>
    </div>

  </div>
</section>

      {/* 🔥 CTA SECTION */}
      <section className="aboutcta">
        <div className="aboutcta-container">
          <div className="aboutcta-image">
            <img src="/images/about_cta.png" alt="CTA" />
            <div className="aboutcta-content">
         <h2>
  Ready to <span>Elevate Your Brand and Space</span> with Innovative Signage & Design?
</h2>
              <Link href="/enquire-now">
                <button className="aboutcta-btn">
                  Get Started
                  <span className="aboutcta-btn-icon">
                    <FiSend />
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
  

    </div>
        </>
  );
};

export default AboutPage;