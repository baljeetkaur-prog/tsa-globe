"use client";

import React, { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import "./ProductModal.css";

interface Product {
  name: string;
  image: string;
  images?: string[];
  specifications: string[];
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onEnquiry: (productName: string) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onEnquiry,
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  const productImages = product?.images?.length
    ? product.images
    : product
      ? [product.image]
      : [];

  useEffect(() => {
    setCurrentImage(0);
  }, [product]);

  if (!product) return null;

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div
        className="product-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="product-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <FaTimes />
        </button>

        {/* IMAGE SLIDER */}
      <div className="product-modal-image">
  <div
    className="product-slider-track"
    style={{
      transform: `translateX(-${currentImage * 100}%)`,
    }}
  >
    {productImages.map((img, index) => (
      <div className="product-slide" key={index}>
        <img
          src={img}
          alt={`${product.name} ${index + 1}`}
        />
      </div>
    ))}
  </div>

  {productImages.length > 1 && (
    <>
      <button
        type="button"
        className="product-slider-btn product-slider-prev"
        onClick={previousImage}
      >
        <FaChevronLeft />
      </button>

      <button
        type="button"
        className="product-slider-btn product-slider-next"
        onClick={nextImage}
      >
        <FaChevronRight />
      </button>

      <div className="product-slider-dots">
        {productImages.map((_, index) => (
          <button
            key={index}
            className={`product-slider-dot ${
              currentImage === index ? "active" : ""
            }`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>
    </>
  )}
</div>

        {/* CONTENT */}
        <div className="product-modal-content">
          <h2>{product.name}</h2>

          <div className="product-modal-divider"></div>

          <h4>Product Specifications</h4>

          <ul>
            {product.specifications.map((spec, index) => (
              <li key={index}>{spec}</li>
            ))}
          </ul>

          <button
            type="button"
            className="product-modal-enquiry"
            onClick={() => onEnquiry(product.name)}
          >
            <FaWhatsapp />
            Enquire on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;