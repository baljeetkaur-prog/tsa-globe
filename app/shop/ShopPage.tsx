"use client";

import React, { useState } from "react";
import { FaWhatsapp, FaEye } from "react-icons/fa";
import ProductModal from "./ProductModal";
import "./ShopPage.css";
interface Product {
  name: string;
  image: string;
  images?: string[];
  specifications: string[];
}

const corporateGifting: Product[] = [
{
  name: "4-in-1 Corporate Recognition & Rewards Gift Set",
  image: "/products/BP1.jpg",
  images: [
    "/products/BP1.jpg",
    "/products/BP1(2).jpg",
  ],
  specifications: [
    "Premium 4-piece corporate gifting set designed for professional occasions",
    "Ideal for employee recognition, rewards, achievements and appreciation",
    "Includes carefully selected gifting items suitable for corporate use",
    "Elegant presentation makes it suitable for clients, employees and business partners",
    "Custom company logo and branding options available",
    "Suitable for corporate events, annual celebrations and special occasions",
    "Available for bulk corporate orders with customisation options",
  ],
},
{
  name: "Corporate Employee Welcome Kit Gift Set – 7-in-1",
  image: "/products/BP2.jpg",
  images: [
    "/products/BP2.jpg",
    "/products/BP2(2).jpg",
    "/products/BP2(3).jpg",
    "/products/BP2(4).jpg",
  ],
  specifications: [
    "Premium 7-in-1 employee welcome kit designed for professional onboarding",
    "Ideal for welcoming new employees and creating a positive first impression",
    "Includes a selection of useful and stylish items for everyday office use",
    "Suitable for employee joining kits, corporate events and team celebrations",
    "Custom company logo, branding and design options available",
    "Can be prepared according to company requirements and branding guidelines",
    "Suitable for bulk orders by companies, organisations and corporate teams",
  ],
},
{
  name: "Premium Chartered Accountant Gift Combo with Name Engraving",
  image: "/products/BP3.jpg",
  images: [
    "/products/BP3.jpg",
    "/products/BP3(2).jpg",
  ],
  specifications: [
    "Premium gift combo designed especially for Chartered Accountants",
    "Personalised name engraving available for a professional touch",
    "Elegant design suitable for office desks and professional spaces",
    "Ideal for Chartered Accountants, finance professionals and business associates",
    "Suitable for birthdays, achievements, promotions and professional celebrations",
    "Customisation options available according to gifting requirements",
    "Suitable for individual and bulk corporate gifting orders",
  ],
},
{
  name: "Custom Designed Vacuum Flask Set with Three Cups BLACK",
  image: "/products/BP4.webp",
  images: [
    "/products/BP4.webp",
    "/products/BP4(2).webp",
    "/products/BP4(3).webp",
    "/products/BP4(4).webp",
  ],
  specifications: [
    "Premium vacuum flask set with three matching cups",
    "Elegant black finish with a professional and stylish appearance",
    "Suitable for offices, corporate gifting and business occasions",
    "Keeps beverages convenient for everyday use and travel",
    "Custom company logo and branding options available",
    "Suitable for employee gifts, client gifts and promotional campaigns",
    "Available for bulk corporate orders with customisation options",
  ],
},
{
  name: "Stylish Ceramic Coffee Mug - Your Logo",
  image: "/products/BP5.webp",
  images: [
    "/products/BP5.webp",
    "/products/BP5(2).webp",
  ],
  specifications: [
    "Stylish ceramic coffee mug suitable for everyday use",
    "Custom company logo and branding can be printed on the mug",
    "Suitable for offices, employees, clients and business partners",
    "Ideal for corporate gifting, promotional campaigns and events",
    "Professional and attractive design suitable for brand promotion",
    "Custom printing options available according to branding requirements",
    "Suitable for bulk corporate and promotional orders",
  ],
},
{
  name: "Custom Logo Insulated Steel Water Bottles | 500ml",
  image: "/products/BP6.webp",
  images: [
    "/products/BP6.webp",
    "/products/BP6(2).webp",
    "/products/BP6(3).webp",
    "/products/BP6(4).webp",
  ],
  specifications: [
    "500ml capacity suitable for everyday use",
    "Durable insulated steel construction",
    "Designed to help maintain the temperature of beverages",
    "Custom company logo and branding options available",
    "Suitable for employees, clients and business partners",
    "Ideal for corporate gifting, promotional campaigns and events",
    "Suitable for bulk orders with customisation requirements",
  ],
},
{
  name: "Ceramic Coffee Mugs - Your Logo",
  image: "/products/BP7.webp",
  images: [
    "/products/BP7.webp",
    "/products/BP7(2).webp",
  ],
  specifications: [
    "Premium ceramic coffee mug suitable for everyday use",
    "Custom company logo and branding can be printed on the mug",
    "Suitable for offices, employees, clients and business partners",
    "Ideal for corporate gifting, promotional campaigns and events",
    "Professional design suitable for brand visibility and promotion",
    "Custom printing options available according to branding requirements",
    "Available for bulk corporate and promotional orders",
  ],
},
{
  name: "Face Customized Bobblehead Business Man",
  image: "/products/BP8.jpg",
  specifications: [
    "Customised business-person bobblehead design",
    "Personalised face customisation available",
    "Suitable for corporate gifting and professional occasions",
    "Ideal for personalised gifts, employee recognition and celebrations",
    "Can be customised to represent a specific person or professional",
    "Suitable for office desks, special occasions and memorable gifts",
    "Customisation options available according to gifting requirements",
  ],
},
{
  name: "Prestigious Customised Round Trophy (Size: 15.24 cm)",
  image: "/products/BP9.webp",
  specifications: [
    "Prestigious round trophy design with an elegant appearance",
    "15.24 cm size suitable for awards and recognition",
    "Customisation options available for names, logos or messages",
    "Ideal for employee achievements, awards and appreciation",
    "Suitable for corporate events, competitions and special occasions",
    "Professional design suitable for offices, organisations and institutions",
    "Available for individual and bulk award requirements",
  ],
},
{
  name: "Customized Wooden Laser Engraved Photo Frame Birthday Gifts",
  image: "/products/BP10.webp",
  specifications: [
    "Premium wooden photo frame with an elegant finish",
    "Laser engraved design for a personalised appearance",
    "Custom names, messages and designs can be engraved",
    "Ideal for birthdays, anniversaries and special occasions",
    "Suitable for personalised gifting and memorable celebrations",
    "Can be customised according to individual gifting requirements",
    "Suitable for individual and bulk gifting orders",
  ],
},
{
  name: "Enchanted Wood Desk Calendar",
  image: "/products/BP11.webp",
  specifications: [
    "Elegant wooden desk calendar with a decorative design",
    "Suitable for office desks, workspaces and reception areas",
    "Practical desktop accessory for everyday use",
    "Ideal for corporate gifting and promotional campaigns",
    "Custom company logo and branding options available",
    "Suitable for employees, clients and business partners",
    "Available for bulk corporate gifting orders",
  ],
},
{
  name: "Hut Keychain",
  image: "/products/BP12.webp",
  specifications: [
    "Unique hut-inspired keychain design",
    "Compact, lightweight and easy to carry",
    "Suitable for everyday use and gifting",
    "Ideal for promotional campaigns and corporate events",
    "Custom logo, name or branding options available",
    "Suitable for employee gifts, clients and promotional giveaways",
    "Available for bulk orders with customisation options",
  ],
},
{
  name: "Personalized Mousepads",
  image: "/products/BP13.webp",
  specifications: [
    "Customised mousepad suitable for everyday office use",
    "Personalised designs available according to your requirements",
    "Suitable for offices, workstations and corporate environments",
    "Custom company logo and branding options available",
    "Ideal for employee gifting, promotional campaigns and corporate events",
    "Can be customised with logos, names, artwork or brand designs",
    "Suitable for individual and bulk corporate orders",
  ],
},
];

const tshirtPrinting: Product[] = [
{
  name: "Mens Polo T-shirt",
  image: "/products/TP1.webp",
  images: [
    "/products/TP1.webp",
    "/products/TP1(2).webp",
    "/products/TP1(3).webp",
  ],
  specifications: [
    "Comfortable polo collar design suitable for everyday wear",
    "Suitable for corporate uniforms, teams and promotional campaigns",
    "Custom logo, artwork and company branding can be printed",
    "Suitable for offices, events, staff uniforms and brand promotions",
    "Available in multiple sizes to suit different requirements",
    "Suitable for employee, team and corporate group orders",
    "Available for bulk orders with custom printing options",
  ],
},
{
  name: "Cotton Premium Round Neck T-shirt",
  image: "/products/TP2.webp",
  images: [
    "/products/TP2.webp",
    "/products/TP2(2).webp",
    "/products/TP2(3).webp",
  ],
  specifications: [
    "Premium cotton fabric designed for comfortable everyday wear",
    "Classic round neck design suitable for casual and corporate use",
    "Suitable for custom logo, artwork and brand printing",
    "Ideal for promotional campaigns, events, teams and businesses",
    "Comfortable fabric suitable for extended wear",
    "Available in multiple sizes to meet different requirements",
    "Suitable for employee, team and bulk corporate orders",
  ],
},
{
  name: "Ultra Premium Crew Neck Sweatshirt",
  image: "/products/TP3.webp",
  specifications: [
    "Ultra premium crew neck sweatshirt designed for comfort and everyday wear",
    "Soft and comfortable fabric suitable for extended use",
    "Suitable for teams, corporate groups and promotional campaigns",
    "Custom logo, artwork and branding options available",
    "Ideal for employee uniforms, events and team merchandise",
    "Suitable for casual, outdoor and corporate group activities",
    "Available in multiple sizes for individual and bulk requirements",
  ],
},
{
  name: "Collar Neck T-Shirt",
  image: "/products/TP4.webp",
  specifications: [
    "Classic collar neck design suitable for professional and casual wear",
    "Suitable for corporate uniforms, teams and promotional activities",
    "Custom company logo, artwork and branding options available",
    "Ideal for offices, events, staff uniforms and business promotions",
    "Comfortable design suitable for regular and extended wear",
    "Available in multiple sizes to meet different requirements",
    "Suitable for employee, team and bulk corporate orders",
  ],
},
 {
  name: "Export T-Shirt",
  image: "/products/TP5.webp",
  specifications: [
    "Export-quality T-shirt designed for comfortable everyday wear",
    "Comfortable fit suitable for casual, corporate and promotional use",
    "Suitable for custom logo, artwork and company branding",
    "Ideal for promotional campaigns, events, teams and businesses",
    "Suitable for employee uniforms and group merchandise",
    "Available in multiple sizes to meet different requirements",
    "Suitable for individual and bulk custom printing orders",
  ],
},
{
  name: "Windcheater Jacket",
  image: "/products/TP6.webp",
  specifications: [
    "Lightweight windcheater jacket suitable for everyday outdoor wear",
    "Designed to provide protection from wind and light outdoor conditions",
    "Suitable for outdoor activities, teams and promotional campaigns",
    "Custom company logo, artwork and branding options available",
    "Ideal for corporate teams, events, staff uniforms and promotions",
    "Available in multiple sizes to meet different requirements",
    "Suitable for bulk orders with custom branding options",
  ],
},
{
  name: "Custom Hoodies",
  image: "/products/TP7.jpg",
  specifications: [
    "Comfortable hoodie suitable for casual and everyday wear",
    "Custom logo, artwork and design printing options available",
    "Suitable for teams, events, corporate groups and promotional campaigns",
    "Ideal for employee merchandise, team wear and brand promotions",
    "Custom designs can be created according to branding requirements",
    "Available in multiple sizes to suit different requirements",
    "Suitable for individual and bulk custom printing orders",
  ],
},
{
  name: "Branded Polo T-Shirts",
  image: "/products/TP8.jpg",
  specifications: [
    "Polo-style T-shirt with a smart and professional appearance",
    "Custom company logo, artwork and branding options available",
    "Suitable for teams, businesses, offices and corporate uniforms",
    "Ideal for promotional campaigns, events and staff clothing",
    "Comfortable design suitable for regular and extended wear",
    "Available in multiple sizes to meet different requirements",
    "Suitable for employee, team and bulk corporate orders",
  ],
},
{
  name: "Jackets",
  image: "/products/TP9.webp",
  specifications: [
    "Customisable jacket suitable for everyday and professional use",
    "Suitable for corporate teams, events and promotional campaigns",
    "Custom company logo, artwork and branding options available",
    "Ideal for staff uniforms, team wear and corporate promotions",
    "Suitable for outdoor activities and group events",
    "Available in multiple sizes to meet different requirements",
    "Suitable for individual and bulk custom branding orders",
  ],
},
{
  name: "Promotional T-Shirts",
  image: "/products/TP10.webp",
  specifications: [
    "Designed specifically for promotional campaigns and brand visibility",
    "Custom company logo, artwork and branding can be printed",
    "Suitable for corporate events, exhibitions, campaigns and businesses",
    "Ideal for promotional giveaways, staff wear and team activities",
    "Custom designs can be created according to branding requirements",
    "Available in multiple sizes to suit different requirements",
    "Suitable for individual and bulk promotional orders",
  ],
},
];

const ShopPage = () => {
  const whatsappNumber = "919888475608";

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const handleEnquiry = (productName: string) => {
    const message = `Hello, I am interested in ${productName}. Please share the details and pricing.`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  const renderProducts = (products: Product[]) => {
    return (
      <div className="shop-products-grid">
        {products.map((product, index) => (
          <div className="shop-product-card" key={index}>
            <div className="shop-product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="shop-product-content">
              <h3>{product.name}</h3>

              <div className="shop-product-buttons">
                <button
                  type="button"
                  className="shop-view-btn"
                  onClick={() => setSelectedProduct(product)}
                >
                  <FaEye />
                  View More
                </button>

                <button
                  type="button"
                  className="shop-enquiry-btn"
                  onClick={() => handleEnquiry(product.name)}
                >
                  <FaWhatsapp className="shop-whatsapp-icon" />
                  Enquire
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="shop-page">

      {/* HERO */}
      <section className="shop-banner">
        <div className="shop-banner-overlay"></div>

        <div className="shop-banner-content">
          <h1>Our Shop</h1>

          <div className="shop-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Shop</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="shop-intro">
        <div className="shop-container">
          <div className="shop-section-header">

            <div className="shop-badge">
              <span className="shop-badge-dot"></span>
              OUR PRODUCTS
            </div>

            <h2 className="shop-main-heading">
              Explore Our <span>Products</span>
            </h2>

            <p>
              Explore our range of corporate gifting products and
              customised apparel. Select a product and send us your
              enquiry directly on WhatsApp.
            </p>

          </div>
        </div>
      </section>

      {/* CORPORATE GIFTING */}
      <section className="shop-category">
        <div className="shop-container">

          <div className="shop-category-header">
            <div>
              <span className="shop-category-label">
                CORPORATE GIFTING
              </span>

              <h2>
                Corporate <span>Gifting Products</span>
              </h2>
            </div>

            <p>
              Customised gifting products for businesses, events,
              employees and clients.
            </p>
          </div>

          {renderProducts(corporateGifting)}

        </div>
      </section>

      {/* T-SHIRT PRINTING */}
      <section className="shop-category shop-category-alt">
        <div className="shop-container">

          <div className="shop-category-header">
            <div>
              <span className="shop-category-label">
                CUSTOM APPAREL
              </span>

              <h2>
                T-Shirt <span>Printing</span>
              </h2>
            </div>

            <p>
              Get customised T-shirts, sweatshirts and jackets for
              teams, events, businesses and promotions.
            </p>
          </div>

          {renderProducts(tshirtPrinting)}

        </div>
      </section>

      {/* PRODUCT MODAL */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquiry={handleEnquiry}
      />

    </main>
  );
};

export default ShopPage;