import "../website.css";
import "../responsive.css";
import Seo from "../Components/Seo";
import Header from "../Layout/header";
import HomeHero from "../Components/HomeHero";
import ServicesCarousel from "../Components/ServicesCarousel";
import HomeHowItWorks from "../Components/HomeHowItWorks";
import AboutUsSection from "../Components/AboutUsSection";
import TestimonialsSection from "../Components/TestimonialsSection";
import EnquiryFormSection from "../Components/EnquiryFormSection";
import HomeCtaBanner from "../Components/HomeCtaBanner";
import Footer from "../Layout/footer";

const Home = () => {
  return (
    <div className="website min-h-screen bg-[#FAF8F3] text-[#1E261F]">
      <Seo
        title="Ibhanan Home Care Service | Compassionate Home Care in Guwahati"
        description="Professional home-care and home-healthcare support for elderly people, patients, families and children in Guwahati and beyond. Call or WhatsApp +91 84860 29239."
      />
      <Header />
      <main className="font-sans">
        <HomeHero />
        <ServicesCarousel />
        <HomeHowItWorks />
        <AboutUsSection />
        <TestimonialsSection />
        <EnquiryFormSection />
        <HomeCtaBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
