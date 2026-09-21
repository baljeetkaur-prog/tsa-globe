import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "@/app/components/Navbar";
import BootstrapClient from "@/app/components/BootstrapClient";
import Carousel from "./components/Carousel";
import ServiceSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import MainServices from "./components/MainServices";
import Stats from "./components/Stats";
import ProcessSection from "./components/ProcessSection";
import ProjectsSection from "./components/ProjectsSection";
import SignageSection from "./components/SignageSection";
import ReviewsSection from "./components/ReviewsSection";
import Clients from "./components/Clients";
import VideoSection from "./components/VideoSection";
import BlogsSection from "./components/BlogsSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
export const metadata = {
  title: "TSA Globe | Premium Signage & Branding Solutions in Phagwara, Punjab",
  description:
    "TSA Globe offers top-quality custom signage solutions in Phagwara, Punjab, including LED signs, acrylic signage, 3D letters, and luxury branding displays. Elevate your business presence with stylish, durable, and innovative signage for shops, offices, and commercial spaces in Phagwara.",
  keywords: [
    "signage company Phagwara",
    "LED signage Phagwara",
    "acrylic signage Phagwara",
    "3D letters Phagwara",
    "custom signage Phagwara",
    "shop signage Phagwara",
    "office signage Phagwara",
    "luxury branding displays Phagwara",
    "premium sign boards Phagwara",
    "outdoor signage Phagwara",
    "indoor signage Phagwara",
    "TSA Globe Phagwara"
  ],
  authors: [{ name: "TSA Globe" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    
    <html lang="en">
       <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>

<body>
  <Navbar />
  {children}   {/* page content */}
  <Footer />
  <FloatingButtons />  {/* ✅ add here */}
  <BootstrapClient />
</body>
    </html>
  );
}