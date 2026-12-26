
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FoodMarquee from "@/components/food-marquee";
import FeaturedPackages from "@/components/featured-packages";
import WhyChooseUs from "@/components/why-choose-us";
import HowItWorks from "@/components/how-it-works";
import CustomCursor from "@/components/custom-cursor";

export default function Home() {
  return (
    <>
      <CustomCursor />

      <main>
        <Navbar />
        <HeroSection />

        <FeaturedPackages />
        <FoodMarquee />
        <WhyChooseUs />
        <HowItWorks />
      </main>
    </>
  );
}




