import "../website.css";
import "../responsive.css";
import Seo from "../Components/Seo";
import Header from "../Layout/header";
import Hero from "../Components/Hero";
import FeaturesStrip from "../Components/FeaturesStrip";
import WhatsIncluded from "../Components/WhatsIncluded";
import CarePlans from "../Components/CarePlans";
import HowItWorks from "../Components/HowItWorks";
import FaqSection from "../Components/FaqSection";
import AssistantBanner from "../Components/AssistantBanner";
import Footer from "../Layout/footer";

const ElderCare = () => {
  return (
    <div className="website min-h-screen bg-[#FAF8F3] text-[#1E261F]">
      <Seo
        title="Elder Care at Home | Ibhanan Home Care Service"
        description="Compassionate and reliable elder care at home in Guwahati. Daily assistance, medication support, mobility care, and companionship from verified caregivers."
      />
      <Header />
      <main className="font-sans">
        <Hero />
        <FeaturesStrip />
        <WhatsIncluded />
        <CarePlans />
        <HowItWorks />
        <FaqSection />
        <AssistantBanner />
      </main>
      <Footer />
    </div>
  );
};

export default ElderCare;
