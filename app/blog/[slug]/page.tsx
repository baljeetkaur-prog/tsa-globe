// app/blog/[slug]/page.tsx
import blogsData from "../../data/blogs";
import Link from "next/link";
import BlogSidebar from "./BlogSidebar";
import Image from "next/image";
import "./BlogDetail.css";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetail({ params }: BlogPageProps) {
  const { slug } = await params;

  const blog = blogsData.find((b) => b.slug === slug);
  if (!blog) return <div>Blog not found</div>;

  // Server-side data for sidebar
  const categories = Array.from(new Set(blogsData.map((b) => b.category))).sort();
  const tags = Array.from(new Set(blogsData.flatMap((b) => b.tags || []))).slice(0, 10);
  const recentPosts = [...blogsData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="blogdetail-page">
      {/* Banner */}
      <div className="blogdetail-banner">
        <div className="blogdetail-overlay" />
        <div className="blogdetail-banner-content">
          <h1>{blog.title}</h1>
         <div className="blogdetail-breadcrumb">
  <Link href="/">Home</Link> &gt; <Link href="/blog">Blogs</Link>
</div>
        </div>
      </div>

      {/* Main content + sidebar */}
      <div className="blogdetail-section">
        <div className="blogdetail-container">
          {/* Left: Main Blog Content */}
          <div className="blogdetail-left">
            {/* Blog image */}
            <div className="blogdetail-image">
              <Image
                src={blog.image}
                alt={blog.title}
                width={850}
                height={480}
                className="blogdetail-img"
                priority
                sizes="(max-width: 768px) 100vw, 850px"
              />
            </div>

            <h2 className="blogdetail-heading">{blog.title}</h2>

            <div className="blogdetail-meta">
              <span className="blogdetail-category">{blog.category}</span>
              <span className="blogdetail-date">
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="meta-separator">•</span>
              <span className="blogdetail-admin">By {blog.author}</span>
            </div>

            <div
              className="blogdetail-content"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            <div className="blogdetail-tags">
              {blog.tags.map((tag, i) => (
                <Link key={i} href="#" className="tag">
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Sidebar */}
          <BlogSidebar 
            categories={categories} 
            recentPosts={recentPosts} 
            tags={tags} 
          />
        </div>
      </div>
    </div>
  );
}