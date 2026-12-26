
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FoodMarquee from "@/components/food-marquee";
import FoodCategories from "@/components/food-categories";
import FeaturedPackages from "@/components/featured-packages";
import WhyChooseUs from "@/components/why-choose-us";
import OurStory from "@/components/our-story";
import HowItWorks from "@/components/how-it-works";
import CustomCursor from "@/components/custom-cursor";
import AnimatedStatistics from "@/components/animated-statistics";
import EventGallery from "@/components/event-gallery";
import Testimonials from "@/components/testimonials";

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
        <EventGallery />
        <Testimonials />
        {/* <AnimatedStatistics /> */}
      </main>
    </>
  );
}






