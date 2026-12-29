import { MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const HomeHero = () => {
  const whatsappUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, I would like to request care for a loved one in Guwahati.",
  );

  return (
    <section
      id="home"
      className="hero-mobile-compact relative overflow-hidden bg-[#FAF8F3] border-b border-[#E5E8DF]"
    >
      {/* Right-side Hero Image */}
      <div
        className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[55%] overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/images/hero-elder-care.jpg"
          alt=""
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-y-0 left-0 w-32 lg:w-44 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/60 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-10 pb-12 md:py-16 lg:py-24">
        <div className="max-w-xl">
          {/* Location Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] px-3.5 py-1 text-xs font-medium text-[#1D5B26] mb-6">
            <MapPin size={13} strokeWidth={2.2} />
            <span>Home Care in Guwahati</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-tight leading-[1.08] text-[#1E261F]">
            Care That Feels
            <span className="block mt-1">
              Like <em className="italic text-[#1D5B26]">Family.</em>
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-5 text-base sm:text-lg text-[#455046] leading-relaxed max-w-md">
            Professional care for your loved ones, delivered with compassion in
            the comfort of home.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm sm:text-[15px] font-medium px-6 py-3 rounded-full transition-colors shadow-sm"
            >
              <MessageCircle size={17} />
              <span>Request Care on WhatsApp</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] border border-[#C6D2BE] text-sm sm:text-[15px] font-medium px-6 py-3 rounded-full transition-colors"
            >
              <span>Explore Services</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Mobile Hero Photo */}
        <div className="md:hidden mt-8 overflow-hidden rounded-2xl border border-[#E5E8DF] shadow-sm">
          <img
            src="/images/hero-elder-care.jpg"
            alt="Ibhanan caregiver smiling with an elderly woman at home"
            className="w-full h-64 object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
