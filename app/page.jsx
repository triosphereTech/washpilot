import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Strengths from "@/components/Strengths";
import FeatureSpotlights from "@/components/FeatureSpotlights";
import Industries from "@/components/Industries";
import FeaturesGrid from "@/components/FeaturesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Strengths />
        <FeatureSpotlights />
        <Industries />
        <FeaturesGrid />
        <WhyChooseUs />
        <Pricing />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
