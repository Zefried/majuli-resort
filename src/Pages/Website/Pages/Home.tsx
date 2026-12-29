import "../website.css";
import "../responsive.css";
import Seo from "../Components/Seo";
import Header from "../Layout/header";
import HomeHero from "../Components/HomeHero";
import ServicesCarousel from "../Components/ServicesCarousel";
import HomeHowItWorks from "../Components/HomeHowItWorks";
import WhyTrustSection from "../Components/WhyTrustSection";
import HomeCtaBanner from "../Components/HomeCtaBanner";
import Footer from "../Layout/footer";

const Home = () => {
  return (
    <div className="website min-h-screen bg-[#FAF8F3] text-[#1E261F]">
      <Seo
        title="Ibhanan Home Care Service | Care That Feels Like Family in Guwahati"
        description="Trusted home care services in Guwahati, Assam. Elder care, home nursing, patient care, mother & baby care, babysitting, and domestic help."
      />
      <Header />
      <main className="font-sans">
        <HomeHero />
        <ServicesCarousel />
        <HomeHowItWorks />
        <WhyTrustSection />
        <HomeCtaBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
