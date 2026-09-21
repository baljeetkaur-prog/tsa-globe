"use client";

import React, { useState } from "react";
import "./Navbar.css";
import { BsChevronDown, BsTelephoneOutbound } from "react-icons/bs";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="tsa-navbar">
      <div className="tsa-container">

        {/* LEFT SIDE */}
        <div className="tsa-left">

          {/* Logo */}
          <div className="tsa-logo-wrapper">
            <Link href="/">
              <img
                src="/images/tsa-logo.png"
                alt="TSA Logo"
                className="tsa-logo"
              />
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <ul className="tsa-menu desktop-menu">

            <li>
              <Link href="/">Home</Link>
              <BsChevronDown className="tsa-chevron" />
            </li>

            <li>
              <Link href="/about">About Us</Link>
              <BsChevronDown className="tsa-chevron" />
            </li>

            {/* Services */}
            <li className="has-dropdown">
              <Link href="/services">Services</Link>
              <BsChevronDown className="tsa-chevron" />

              <ul className="dropdown">
                <li>
                  <Link href="/services/advertisement-solutions">
                    Advertisement Solutions
                  </Link>
                </li>

                <li>
                  <Link href="/services/flex-printing">
                    Flex Printing & Hoarding
                  </Link>
                </li>

                <li>
                  <Link href="/services/branding-print-materials">
                    Branding & Print Materials
                  </Link>
                </li>

                <li>
                  <Link href="/services/premium-signage">
                    Premium Signage Solutions
                  </Link>
                </li>

                <li>
                  <Link href="/services/led-display">
                    LED & Display Systems
                  </Link>
                </li>

                <li>
                  <Link href="/services/interior-fitout">
                    Interior & Fit Out Services
                  </Link>
                </li>
              </ul>
            </li>

            {/* SHOP */}
            <li>
              <Link href="/shop">Shop</Link>
              <BsChevronDown className="tsa-chevron" />
            </li>

            <li>
              <Link href="/blog">Blogs</Link>
              <BsChevronDown className="tsa-chevron" />
            </li>

            <li>
              <Link href="/contact">Contact Us</Link>
              <BsChevronDown className="tsa-chevron" />
            </li>

          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="tsa-right desktop-right">

          <div className="tsa-call">
            <BsTelephoneOutbound className="tsa-icon" />

            <div>
              <span>Call Us Now</span>
              <p>+91 988847-5608</p>
            </div>
          </div>

          <Link href="/enquire-now" className="tsa-quote-btn">
            Get a Quote!
          </Link>

        </div>

        {/* MOBILE TOGGLE */}
        <div
          className={`tsa-toggle ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* MOBILE OVERLAY */}
        <div
          className={`tsa-nav-overlay ${isOpen ? "show" : ""}`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* MOBILE SIDEBAR */}
        <div className={`tsa-sidebar ${isOpen ? "open" : ""}`}>

          {/* HEADER */}
          <div className="tsa-sidebar-header">
            <h3>Main Menu</h3>
          </div>

          {/* SIDEBAR LINKS */}
          <ul className="tsa-sidebar-links">

            <li>
              <Link href="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

            <li>
              <Link href="/about" onClick={() => setIsOpen(false)}>
                About Us
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

            <li>
              <Link href="/services" onClick={() => setIsOpen(false)}>
                Services
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

            {/* SHOP */}
            <li>
              <Link href="/shop" onClick={() => setIsOpen(false)}>
                Shop
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

            <li>
              <Link href="/blog" onClick={() => setIsOpen(false)}>
                Blogs
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

            <li>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                Contact Us
              </Link>
              <BsChevronDown className="right-icon" />
            </li>

          </ul>

          {/* BUTTON */}
          <Link
            href="/enquire-now"
            className="tsa-sidebar-btn"
            onClick={() => setIsOpen(false)}
          >
            Get a Quote
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;