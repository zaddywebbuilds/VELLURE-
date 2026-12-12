import MotionProvider from "@/components/MotionProvider";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EmpathySection from "@/components/EmpathySection";
import AgitationSection from "@/components/AgitationSection";
import SolutionSection from "@/components/SolutionSection";
import ProductShowcase from "@/components/ProductShowcase";
import ComparisonSection from "@/components/ComparisonSection";
import TransparencySection from "@/components/TransparencySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ExperienceSection from "@/components/ExperienceSection";
import BundleSection from "@/components/BundleSection";
import HowToOrderSection from "@/components/HowToOrderSection";
import OrderSection from "@/components/OrderSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function Home() {
  return (
    <MotionProvider>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar />
        <Navbar />
      </div>

      <main>
        {/* Funnel order: concern, consequence, trust, products, price,
            then the order form, with everything after it supporting the sale. */}
        <HeroSection />
        <EmpathySection />
        <AgitationSection />
        <SolutionSection />
        <ProductShowcase />
        <ComparisonSection />
        <TransparencySection />
        <BundleSection />
        <TestimonialsSection />
        <OrderSection />
        <HowToOrderSection />
        <ExperienceSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />
    </MotionProvider>
  );
}
