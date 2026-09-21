"use client";

import React, { useEffect, useRef } from "react";
import "./GallerySection.css";

const images = [
  "/images/img1.png",
  "/images/img2.png",
  "/images/img3.png",
  "/images/img4.png",
  "/images/img5.png",
  "/images/img6.png",
  "/images/img7.png",
  "/images/img8.jpeg",
];

const GallerySection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  // ✅ DUPLICATE IMAGES (key fix)
  const row1Images = [...images.slice(0, 4), ...images.slice(0, 4), ...images.slice(0, 4)];
const row2Images = [...images.slice(4, 8), ...images.slice(4, 8), ...images.slice(4, 8)];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / windowHeight;

        const move = progress * 300; // increased for better effect

        if (row1Ref.current && row2Ref.current) {
          row1Ref.current.style.transform = `translateX(-${move}px)`;
         row2Ref.current.style.transform = `translateX(${move - 600}px)`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="gallerysec" ref={sectionRef}>
      
      {/* BIG TEXT */}
      <div className="gallerysec-heading">
        <h1>GALLERY</h1>
      </div>

      {/* ROW 1 */}
      <div className="gallerysec-row" ref={row1Ref}>
        {row1Images.map((img, i) => (
          <div className={`gallerysec-item item-${i % 4}`} key={i}>
            <img src={img} alt="gallery" />
          </div>
        ))}
      </div>

      {/* ROW 2 */}
      <div className="gallerysec-row row2" ref={row2Ref}>
        {row2Images.map((img, i) => (
          <div className={`gallerysec-item item-${i % 4}`} key={i}>
            <img src={img} alt="gallery" />
          </div>
        ))}
      </div>

    </section>
  );
};

export default GallerySection;