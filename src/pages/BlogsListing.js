import React from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import './BlogsListing.css';

function BlogsListing() {
  return (
    <div className="blogs-listing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1 className="hero-title">The Journal</h1>
          <p className="hero-subtitle">Insights on Intentional Style</p>
          <p className="hero-description">
            Explore thoughtful perspectives on modest fashion, wardrobe building, and 
            the art of dressing with intention. A collection of articles designed to 
            inspire clarity and confidence.
          </p>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="blogs-section">
        <div className="blogs-container">
          <div className="blogs-grid">
            {blogsData.map((blog, index) => (
              <article 
                key={blog.id} 
                className={`blog-card ${index === 0 ? 'featured' : ''}`}
              >
                <div className="blog-card-inner">
                  <div className="blog-category">{blog.category}</div>
                  <h2 className="blog-title">
                    <Link to={`/blogs/${blog.slug}`} className="blog-title-link">
                      {blog.title}
                    </Link>
                  </h2>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  
                  <Link to={`/blogs/${blog.slug}`} className="read-more-btn">
                    <span>Read Article</span>
                    <span className="arrow">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogsListing;
