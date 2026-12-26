
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FoodMarquee from "@/components/food-marquee";
import FoodCategories from "@/components/food-categories";
import FeaturedPackages from "@/components/featured-packages";
import WhyChooseUs from "@/components/why-choose-us";
import OurStory from "@/components/our-story";
import HowItWorks from "@/components/how-it-works";
import CustomCursor from "@/components/custom-cursor";

export default function Home() {
  return (
    <>
      <CustomCursor />

      <main>
        <Navbar />
        <HeroSection />
        <FoodMarquee />
        <FoodCategories />
        <FeaturedPackages />
        <WhyChooseUs />
        <OurStory />
        <HowItWorks />
      </main>
    </>
  );
}






