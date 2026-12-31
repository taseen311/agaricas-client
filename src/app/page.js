

import HeroSection from "@/components/hero-section";
import FoodMarquee from "@/components/food-marquee";
import FoodCategories from "@/components/food-categories";
import FeaturedPackages from "@/components/featured-packages";
import WhyChooseUs from "@/components/why-choose-us";
import OurStory from "@/components/our-story";
import HowItWorks from "@/components/how-it-works";
import EventGallery from "@/components/event-gallery";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FoodMarquee />
      <FoodCategories />
      <FeaturedPackages />
      <WhyChooseUs />
      <OurStory />
      <HowItWorks />
      <EventGallery />
      <Testimonials />
    </>
  );
}
