import { Sparkles } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const Hero = () => {
  const chatUrl = createWhatsAppUrl(
    "Hi Ibhanan Assistant, I would like to learn about Elder Care at Home services in Guwahati.",
  );
  const callbackUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, please call me back regarding Elder Care at Home.",
  );

  return (
    <section
      id="home"
      className="hero-mobile-compact relative overflow-hidden bg-[#FAF8F3] border-b border-[#E5E8DF]"
    >
      {/* Right-side Hero Image (keeps both faces crisp and uncropped) */}
      <div
        className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[55%] overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/images/hero-elder-care.jpg"
          alt=""
          className="w-full h-full object-cover object-top"
        />
        {/* Short soft fade only along the left seam */}
        <div className="absolute inset-y-0 left-0 w-32 lg:w-44 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/60 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-10 pb-12 md:py-16 lg:py-20">
        <div className="max-w-xl">
          {/* Breadcrumb Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] px-3.5 py-1 text-xs font-medium text-[#1D5B26] mb-6">
            <span>Services</span>
            <span className="text-[#7A8B7C]">&rsaquo;</span>
            <span>Elder Care</span>
          </div>

          {/* Editorial Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-medium tracking-tight leading-[1.08] text-[#1E261F]">
            Elder Care
            <span className="block italic text-[#1D5B26] mt-1">at Home</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-[#455046] leading-relaxed max-w-md">
            Compassionate and reliable care for your elderly loved ones, in the
            comfort of their home.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={chatUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm sm:text-[15px] font-medium px-6 py-3 rounded-full transition-colors shadow-sm"
            >
              <Sparkles size={16} />
              <span>Chat with Ibhanan Assistant</span>
            </a>

            <a
              href={callbackUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EEF4E7] text-[#1D5B26] border border-[#C6D2BE] text-sm sm:text-[15px] font-medium px-6 py-3 rounded-full transition-colors"
            >
              Get a Callback
            </a>
          </div>
        </div>

        {/* Mobile Hero Photo */}
        <div className="md:hidden mt-8 overflow-hidden rounded-2xl border border-[#E5E8DF] shadow-sm">
          <img
            src="/images/hero-elder-care.jpg"
            alt="Smiling elderly woman with her Ibhanan caregiver at home"
            className="w-full h-64 object-cover object-right"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
