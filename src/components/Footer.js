import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <p className="footer-brand">Style By Rehma</p>
            <p className="footer-description">Modest Fashion Styling & Wardrobe Consultancy</p>
            <p className="footer-location">Based in UAE</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Our Philosophy</h4>
            <ul className="footer-list">
              <li>Intentional Dressing</li>
              <li>Emotional Clarity</li>
              <li>Sustainable Wardrobes</li>
              <li>Confidence Through Style</li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {currentYear} Style By Rehma. All rights reserved.</p>
          <p className="footer-note">Crafted with intention and elegance</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
