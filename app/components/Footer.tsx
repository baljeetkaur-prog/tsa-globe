"use client";

import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <footer
      className="footer"
      style={{ backgroundImage: "url('/images/footer_bg.png')" }}
    >
      <div className="footer-container">

        {/* LEFT - LOGO + TEXT */}
        <div className="footer-col footer-left">
          <img src="/images/tsa-logo.png" alt="logo" className="footer-logo" />
          <p>
            TSA Globe specializes in premium signage and branding solutions, delivering high-quality designs, fabrication, and installation that help businesses stand out with impact and precision.
          </p>
        </div>

        {/* LINKS COLUMN 1 */}
        <div className="footer-col">
          <ul>
             <li><Link href="/" className="footer-link">Home</Link></li>
            <li><Link href="/about" className="footer-link">About Us</Link></li>
            <li><Link href="/services" className="footer-link">Our Services</Link></li>
            <li><Link href="/blog" className="footer-link">Blogs</Link></li>
            <li><Link href="/contact" className="footer-link">Contact Us</Link></li>
          </ul>
        </div>

        {/* LINKS COLUMN 2 */}
        <div className="footer-col">
          <ul>
            <li><Link href="/services/advertisement-solutions" className="footer-link">Advertisement Solutions</Link></li>
            <li><Link href="/services/flex-printing" className="footer-link">Flex Printing & Hoardings</Link></li>
            <li><Link href="/services/branding-print-materials" className="footer-link">Branding & Print Materials</Link></li>
            <li><Link href="/services/premium-signage" className="footer-link">Signage Solutions</Link></li>
             <li><Link href="/services/led-display" className="footer-link">LED & Display Systems</Link></li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="footer-col footer-right">
          <h2 className="footer-phone">+91 988847-5608</h2>
          <p className="footer-email">tsaglobe1@gmail.com</p>

          <div className="footer-socials">
            <a href="https://www.facebook.com/tsaglobe/" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/tsa.globe/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.youtube.com/@tsaglobe" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>
            <a href="https://www.linkedin.com/company/tsa-globe/?originalSubdomain=in" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {new Date().getFullYear()}{" "}
            <Link href="/" className="footer-link-credit">TSA Globe</Link>. All rights reserved.
          </p>
        </div>
      </div>

      {/* IMAGE SECTION */}
      <div className="footer-image">
        <div className="footer-overlay">
          <h1>TSA GLOBE</h1>
        </div>
        <img src="/images/footer_img.jpg" alt="footer visual" />
      </div>

    </footer>
  );
};

export default Footer;