"use client";

import React, { useEffect, useRef, useState } from "react";
import "./BlogsSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import blogsData from "../data/blogs"; // import the blogs file
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const BlogsSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [latestBlogs, setLatestBlogs] = useState<typeof blogsData>([]);
  const router = useRouter();

  useEffect(() => {
    // 🔹 Get latest 3 blogs sorted by date descending
    const sortedBlogs = [...blogsData]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);

    setLatestBlogs(sortedBlogs);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const badge = document.querySelector(".blogsec-badge");
      const heading = document.querySelector(".blogsec-heading");
      const cards = cardsRef.current;

      gsap.set([badge, heading], { y: 60, opacity: 0 });
      gsap.set(cards, { y: 80, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      // Animate header
      tl.to(badge, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" });
      tl.to(
        heading,
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.5"
      );

      // Animate cards
      tl.to(
        cards,
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.25 },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [latestBlogs]);

  return (
    <section className="blogsec" ref={sectionRef}>
      <div className="blogsec-container">
        {/* HEADER */}
        <div className="blogsec-header-wrapper">
          <div className="blogsec-header-row">
            <div className="blogsec-badge">
              <span className="blogsec-badge-dot"></span>
              Insights & Updates
            </div>
            <div className="blogsec-heading-column">
              <h2 className="blogsec-heading">
                Latest <span>Blog Insights</span>
              </h2>
            </div>
          </div>
        </div>

        {/* BLOG CARDS */}
        <div className="blogsec-cards">
          {latestBlogs.map((blog, i) => (
           <div
  key={blog.id}
  className="blogsec-card"
  ref={(el) => { if (el) cardsRef.current[i] = el; }}
  onClick={() => router.push(`/blog/${blog.slug}`)} // navigate to detail page
  style={{ cursor: "pointer" }} // show pointer on hover
>
  <div className="blogsec-image-card">
    <span className="blogsec-img-badge">{blog.category}</span>
    <img src={blog.image} alt={blog.title} />
  </div>
  <div className="blogsec-content-card">
    <span className="blogsec-author">
      By <span>Admin</span>
    </span>
    <h3 className="blogsec-title">{blog.title}</h3>
    <p className="blogsec-desc">{blog.summary}</p>
  </div>
</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;