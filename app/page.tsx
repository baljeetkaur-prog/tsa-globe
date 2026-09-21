import AboutSection from "./components/AboutSection";
import BlogsSection from "./components/BlogsSection";
import Carousel from "./components/Carousel";
import Clients from "./components/Clients";
import FloatingButtons from "./components/FloatingButtons";
import GallerySection from "./components/GallerySection";
import MainServices from "./components/MainServices";
import ProcessSection from "./components/ProcessSection";
import ProjectsSection from "./components/ProjectsSection";
import ReviewsSection from "./components/ReviewsSection";
import ServicesSection from "./components/ServicesSection";
import SignageSection from "./components/SignageSection";
import Stats from "./components/Stats";
import VideoSection from "./components/VideoSection";

export default function Home() {
  return (
    <>
      <Carousel/>
      <ServicesSection/>
      <AboutSection/>
      <MainServices/>
      <Stats/>
      <ProcessSection/>
      <ProjectsSection/>
      <SignageSection/>
      <ReviewsSection/>
      <Clients/>
      <VideoSection/>
      <BlogsSection/>
      <GallerySection/>
    </>
  );
}