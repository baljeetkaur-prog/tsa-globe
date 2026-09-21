"use client";

import React, { useState } from "react";
import Link from "next/link";
import blogsData from "../data/blogs";
import { FiSearch, FiCalendar } from "react-icons/fi";
import "./BlogPage.css";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BlogPage() {
const categories = Array.from(
  new Set(blogsData.map((blog) => blog.category))
).sort();
const recentPosts = [...blogsData]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
const searchParams = useSearchParams();

const [searchTerm, setSearchTerm] = useState(
  searchParams.get("search") || ""
);
useEffect(() => {
  const query = searchParams.get("search") || "";
  setSearchTerm(query);
  setCurrentPage(1);
}, [searchParams]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const blogsPerPage = 7;
const filteredBlogs = blogsData.filter((blog) => {
  const matchesSearch =
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (blog.tags || []).some((tag) =>
      tag.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const matchesCategory =
    selectedCategory === "" || blog.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
 const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const tags = Array.from(
  new Set(blogsData.flatMap((blog) => blog.tags || []))
).slice(0, 10);


  // Get blogs for current page
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
 const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

const handlePageChange = (pageNumber: number) => {
  setCurrentPage(pageNumber);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

  return (
    
    <div className="blog-page">
      {/* 🔥 BANNER */}
      <div className="blog-banner">
        <div className="blog-overlay"></div>
        <div className="blog-content">
          <h1>Our Blogs</h1>
          <div className="blog-breadcrumb">
            <Link href="/">Home</Link> &gt; <span>Blogs</span>
          </div>
        </div>
      </div>

      {/* BLOG LIST WITH SIDEBAR */}
   <section className={`blog-section ${currentBlogs.length === 1 ? "single-section" : ""}`}>
        <div className="blog-container">
          <div className="blog-main-layout">
            {/* LEFT COLUMN: BLOG CARDS */}
          <div className="blog-list">
  {currentBlogs.length > 0 ? (
    currentBlogs.map((blog) => (
      <div key={blog.id} className="blog-card">
        <div className="blog-card-image-wrapper">
          <img src={blog.image} alt={blog.title} className="blog-card-image" />
        </div>
        <div className="blog-card-content">
          <h2>{blog.title}</h2>
          <div className="blog-card-meta">
            <span className="blog-category">{blog.category}</span>
            <span className="blog-date">
              {new Date(blog.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="meta-separator">•</span>
            <span className="blog-admin">By Admin</span>
          </div>
          <p>{blog.summary}</p>
          <Link href={`/blog/${blog.slug}`} className="read-more">
            Read More
          </Link>
        </div>
      </div>
    ))
  ) : (
    <div className="no-results">
      <h3>No blogs found</h3>
      <p>Try searching with different keywords.</p>
    </div>
  )}
</div>

            {/* RIGHT COLUMN: SIDEBAR */}
            <aside className="blog-sidebar">
              {/* 🔹 Search */}
              <div className="sidebar-widget search-widget">
                <h3>Search</h3>
                <div className="search-input-wrapper">
                 <input
  type="text"
  placeholder="Search blogs..."
  value={searchTerm}
  onChange={(e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // reset to page 1 when searching
  }}
/>
                  <FiSearch className="search-icon" />
                </div>
              </div>

              {/* 🔹 Categories */}
              <div className="sidebar-widget">
                <h3>Categories</h3>
               <ul className="categories-list">
  <li className={selectedCategory === "" ? "active-category" : ""}>
    <button
      onClick={() => {
        setSelectedCategory("");
        setCurrentPage(1);
      }}
    >
      All
    </button>
  </li>

  {categories.map((cat, index) => (
    <li
      key={index}
      className={selectedCategory === cat ? "active-category" : ""}
    >
      <button
        onClick={() => {
          setSelectedCategory(cat);
          setCurrentPage(1);
        }}
      >
        {cat}
      </button>
    </li>
  ))}
</ul>
              </div>

              {/* 🔹 Recent Posts */}
              <div className="sidebar-widget">
                <h3>Recent Posts</h3>
                <ul className="recent-posts">
                  {recentPosts.map((post) => (
                    <li key={post.id}>
                      <img src={post.image} alt={post.title} />
                      <div className="recent-post-content">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        <div className="post-date">
                          <FiCalendar /> <span>
  {new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  })}
</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 🔹 Popular Tags */}
              <div className="sidebar-widget">
                <h3>Popular Tags</h3>
                <div className="tags">
                 {tags.map((tag, index) => (
                    <Link key={index} href="#" className="tag">
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* PAGINATION */}
         {filteredBlogs.length > blogsPerPage && (
            <div className="pagination">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  className={currentPage === i + 1 ? "active" : ""}
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}