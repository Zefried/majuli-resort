import { MapPin, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG, createWhatsAppUrl } from "../utils/whatsapp";
import { useSiteLanguage } from "../Context/LanguageContext";

const HomeHero = () => {
  const { t } = useSiteLanguage();
  const whatsappUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, I would like to request a care consultation in Guwahati.",
  );

  return (
    <section
      id="home"
      className="hero-mobile-compact relative overflow-hidden bg-[#FAF8F3] border-b border-[#E5E8DF]"
    >
      {/* Right-side Hero Image */}
      <div
        className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[54%] overflow-hidden"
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
        <div className="max-w-2xl">
          {/* Location Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] px-3.5 py-1 text-xs font-medium text-[#1D5B26] mb-5">
            <MapPin size={13} strokeWidth={2.2} />
            <span>{t.locationPill}</span>
          </div>

          {/* Strong Suggested Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.1] text-[#1E261F]">
            {t.heroTitleStart}
            <span className="block italic text-[#1D5B26] mt-1">
              {t.heroTitleAccent}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-[#455046] leading-relaxed max-w-xl">
            {t.heroSubtitle}
          </p>

          {/* Prominent Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm sm:text-[15px] font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
            >
              <span>{t.ctaConsult}</span>
              <ArrowRight size={16} />
            </a>

            <a
              href={`tel:${SITE_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] border border-[#C6D2BE] text-sm sm:text-[15px] font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <Phone size={16} />
              <span>{t.ctaCall}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#E6F4EA] hover:bg-[#D1ECD9] text-[#165A2B] border border-[#BFE0C9] text-sm sm:text-[15px] font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <MessageCircle size={16} />
              <span>{t.ctaWhatsapp}</span>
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
