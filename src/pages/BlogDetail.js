import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import './BlogDetail.css';

function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blog = blogsData.find(b => b.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return (
      <div className="blog-not-found">
        <div className="not-found-container">
          <h1>Article Not Found</h1>
          <p>The article you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/blogs')} className="back-btn">
            Return to The Journal
          </button>
        </div>
      </div>
    );
  }

  const blogIndex = blogsData.findIndex(b => b.slug === slug);
  const prevBlog = blogIndex > 0 ? blogsData[blogIndex - 1] : null;
  const nextBlog = blogIndex < blogsData.length - 1 ? blogsData[blogIndex + 1] : null;

  return (
    <article className="blog-detail">
      {/* Back Button */}
      <div className="blog-header-top">
        <button onClick={() => navigate('/blogs')} className="back-btn">
          ← Back to The Journal
        </button>
      </div>

      {/* Meta Info */}
      <div className="blog-meta">
        <span className="blog-category-badge">{blog.category}</span>
      </div>

      {/* Main Content */}
      <div className="blog-content-wrapper">
        <div className="blog-content">
          <div dangerouslySetInnerHTML={{ __html: blog.content }} />
        </div>
      </div>

      {/* SEO Meta Info (hidden) */}
      <div className="blog-seo-meta">
        <div className="seo-title">{blog.seoTitle}</div>
        <div className="seo-description">{blog.metaDescription}</div>
      </div>

      {/* Navigation */}
      {(prevBlog || nextBlog) && (
        <nav className="blog-nav">
          <div className="blog-nav-container">
            {prevBlog ? (
              <button
                onClick={() => navigate(`/blogs/${prevBlog.slug}`)}
                className="nav-link prev"
              >
                <span className="nav-arrow">←</span>
                <span className="nav-text">
                  <span className="nav-label">Previous</span>
                  <span className="nav-title">{prevBlog.title}</span>
                </span>
              </button>
            ) : (
              <div></div>
            )}

            {nextBlog ? (
              <button
                onClick={() => navigate(`/blogs/${nextBlog.slug}`)}
                className="nav-link next"
              >
                <span className="nav-text">
                  <span className="nav-label">Next</span>
                  <span className="nav-title">{nextBlog.title}</span>
                </span>
                <span className="nav-arrow">→</span>
              </button>
            ) : (
              <div></div>
            )}
          </div>
        </nav>
      )}

      {/* CTA Section */}
      <section className="blog-cta">
        <div className="cta-container">
          <h3>Ready to Transform Your Wardrobe?</h3>
          <p>Schedule a styling consultation and begin your journey toward intentional elegance.</p>
          <button className="cta-btn">Get in Touch</button>
        </div>
      </section>
    </article>
  );
}

export default BlogDetail;
