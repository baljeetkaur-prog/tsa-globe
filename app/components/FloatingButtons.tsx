"use client";

import React, { useState, useEffect } from "react";
import { FiChevronUp } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./FloatingButtons.css";

const FloatingButtons = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowTopBtn(true);
      else setShowTopBtn(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const whatsappLink = `https://wa.me/919888475608?text=${encodeURIComponent(
    "Hello TSA Globe team, I would like to inquire about your signage solutions and services."
  )}`;

  return (
    <div className="floating-buttons">
      {showTopBtn && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          <FiChevronUp size={25} />
        </button>
      )}

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
        <FaWhatsapp size={25} />
      </a>
    </div>
  );
};

export default FloatingButtons;