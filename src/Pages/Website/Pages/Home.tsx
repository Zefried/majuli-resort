import { ArrowRight, MapPin, Mouse } from "lucide-react";
import ExploreMajuli from "../Components/ExploreSection";
import FoodDining from "../Components/FoodSection";
import LifeAtMajuli from "../Components/LifeSection";
import StaySection from "../Components/StaySection";
import Seo from "../Components/Seo";
import Footer from "../Layout/footer";
import Header from "../Layout/header";
import { createWhatsAppUrl } from "../utils/whatsapp";

const Home = () => {
  return (
    <div className="website">
      <Seo
        title="Polo Lolad Resort | Cottages and Island Stays in Majuli"
        description="Stay in traditional cottages, enjoy Assamese hospitality, and explore the culture and river landscapes of Majuli, Assam at Polo Lolad Resort."
      />
      <Header />
      <main className="font-sans">
      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-cottages.png')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24">
          {/* Small Label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs tracking-[0.2em] text-[#F5F0E6] uppercase">
              Experience Majuli
            </span>
            <span className="h-[1px] w-16 bg-[#D9B982]" />
          </div>

          {/* Big Heading */}
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-4 max-w-xl">
            Polo Lolad <br /> Resort, Majuli
          </h1>

          {/* Subtext */}
          <p className="text-gray-200 text-base md:text-lg max-w-md mb-8 leading-relaxed">
            Stay amidst nature, experience the soul of Assam.
          </p>

          {/* CTA */}
          <a
            href={createWhatsAppUrl(
              "Hi, I would like to plan a stay at Polo Lolad Resort. Please share availability, room options, and rates.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] font-medium px-6 py-3 rounded-full hover:bg-[#c7a66d] transition"
          >
            Plan Your Stay <ArrowRight size={16} />
          </a>

          {/* Location & Scroll Down */}
          <div className="flex items-center justify-between mt-20 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#D9B982]" />
              <span>Majuli, Assam</span>
            </div>

            <div className="hidden md:flex flex-col items-center gap-1 text-xs tracking-widest uppercase">
              <Mouse size={18} className="text-[#D9B982]" />
              <span>Scroll Down</span>
            </div>
          </div>
        </div>
      </section>

      <StaySection />

      <LifeAtMajuli />
      <FoodDining />
      <ExploreMajuli />
      </main>
      <Footer />
    </div>
  );
};

export default Home;