import AboutSection from "../features/sections/AboutSection";
import AltFeaturesSection from "../features/sections/AltFeaturesSection";
import ClientSection from "../features/sections/ClientSection";
import ContactSection from "../features/sections/ContactSection";
import FaqSection from "../features/sections/FaqSection";
import FeaturesSection from "../features/sections/FeaturesSection";
import HeroSection from "../features/sections/HeroSection";
import OurValues from "../features/sections/OurValues";
import PricingSection from "../features/sections/PricingSection";
import RecentPostsSection from "../features/sections/RecentPostsSection";
import ServicesSection from "../features/sections/ServicesSection";
import StatsSection from "../features/sections/StatsSection";
import TeamSection from "../features/sections/TeamSection";
import TestimonialSection from "../features/sections/TestimonialSection";

function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <OurValues />
      <StatsSection />
      <FeaturesSection />

      <AltFeaturesSection />

      <ServicesSection />
      {/* <PricingSection /> */}
      <FaqSection />
      <TestimonialSection />
      {/* <TeamSection /> */}
      <ClientSection />
      <RecentPostsSection />

      <ContactSection />
    </>
  );
}

export default Home;
