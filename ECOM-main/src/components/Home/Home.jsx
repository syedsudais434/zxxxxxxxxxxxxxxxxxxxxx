import Hero from "../Hero/Hero";
import BrandsBar from "../BrandsBar/BrandsBar";
import NewArrivals from "../NewArrivals/NewArrivals";
import TopSelling from "../TopSelling/TopSelling";
import DressStyle from "../DressStyle/DressStyle";
import TestimonialsSection from "../Testimonials/TestimonotialSection";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandsBar />
      <NewArrivals />
      <TopSelling />
      <DressStyle />
      <TestimonialsSection />
    </>
  );
}