"use client";

import React from "react";
import Link from "next/link";
import { FiCalendar } from "react-icons/fi";
import BlogSearch from "../BlogSearch";

interface BlogSidebarProps {
  categories: string[];
  recentPosts: { id: string; title: string; slug: string; date: string; image: string }[];
  tags: string[];
}

export default function BlogSidebar({ categories, recentPosts, tags }: BlogSidebarProps) {
  return (
    <aside className="blog-sidebar">
      <div className="sidebar-widget search-widget">
        <h3>Search</h3>
        <BlogSearch />
      </div>

      <div className="sidebar-widget">
        <h3>Categories</h3>
        <ul className="categories-list">
          <li className="with-border">
            <Link href="/blog">All</Link>
          </li>
          {categories.map((cat, i) => (
            <li key={i} className={i !== categories.length - 1 ? "with-border" : ""}>
              <Link href={`/blog?category=${encodeURIComponent(cat)}`}>{cat}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-widget">
        <h3>Recent Posts</h3>
        <ul className="recent-posts">
          {recentPosts.map((post) => (
            <li key={post.id}>
              <img src={post.image} alt={post.title} />
              <div className="recent-post-content">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <div className="post-date">
                  <FiCalendar />{" "}
                  <span>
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

      <div className="sidebar-widget">
        <h3>Popular Tags</h3>
        <div className="tags">
          {tags.map((tag, i) => (
            <Link key={i} href="#" className="tag">
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}