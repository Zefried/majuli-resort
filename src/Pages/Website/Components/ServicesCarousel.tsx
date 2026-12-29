import { useState } from "react";
import {
  Users,
  Stethoscope,
  Bed,
  Baby,
  Smile,
  Home,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { createWhatsAppUrl } from "../utils/whatsapp";

const services = [
  {
    title: "Elder Care",
    description:
      "Daily support, companionship and personalized care for senior loved ones.",
    image: "/images/hero-elder-care.jpg",
    icon: Users,
    to: "/services/elder-care",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Elder Care services in Guwahati.",
  },
  {
    title: "Home Nursing",
    description:
      "Professional nursing care at home for recovery, treatment and daily needs.",
    image: "/images/service-nursing.jpg",
    icon: Stethoscope,
    to: "/services/home-nursing",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Home Nursing services in Guwahati.",
  },
  {
    title: "Patient Care",
    description:
      "Attentive care and support for ill, recovering or bedridden patients.",
    image: "/images/service-patient.jpg",
    icon: Bed,
    to: "/services/patient-care",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Patient Care services in Guwahati.",
  },
  {
    title: "Mother & Baby Care",
    description:
      "Reliable care and support for new mothers and newborns.",
    image: "/images/service-mother-baby.jpg",
    icon: Baby,
    to: "/services/mother-baby-care",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Mother & Baby Care services in Guwahati.",
  },
  {
    title: "Babysitting",
    description:
      "Safe, caring and trustworthy child care at home for busy families.",
    image: "/images/service-babysitting.jpg",
    icon: Smile,
    to: "/services/babysitting",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Babysitting services in Guwahati.",
  },
  {
    title: "Domestic Help",
    description:
      "Trained and verified household helpers for everyday home assistance.",
    image: "/images/service-domestic.jpg",
    icon: Home,
    to: "/services/domestic-help",
    message:
      "Hi Ibhanan Home Care Service, I would like to enquire about Domestic Help services in Guwahati.",
  },
];

const VISIBLE_COUNT = 4;

const ServicesCarousel = () => {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, services.length - VISIBLE_COUNT);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleServices = services.slice(startIndex, startIndex + VISIBLE_COUNT);

  return (
    <section id="services" className="bg-[#FAF8F3] py-14 md:py-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1.5">
            Our Services
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
            Choose the Care You Need
          </h2>
          <p className="mt-2 text-[15px] sm:text-base text-[#525D53]">
            Reliable, personalized and home-based care services in Guwahati.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous services"
            className="hidden md:flex absolute -left-4 lg:-left-5 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E5E8DF] shadow-sm items-center justify-center text-[#1E261F] hover:bg-[#EEF4E7] hover:text-[#1D5B26] transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Cards Grid (2x2 on mobile via responsive.css) */}
          <div className="services-grid-mobile grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {visibleServices.map((service) => {
              const Icon = service.icon;
              const imageAndTitle = (
                <>
                  <div className="relative">
                    <div className="service-card-img overflow-hidden rounded-t-2xl h-44 bg-[#EAECE6]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="service-card-badge absolute -bottom-5 left-4 w-11 h-11 rounded-full bg-white border border-[#E5E8DF] shadow-xs flex items-center justify-center text-[#1D5B26]">
                      <Icon size={19} strokeWidth={1.8} />
                    </div>
                  </div>
                  <div className="service-card-body px-5 pt-7 pb-3">
                    <h3 className="text-[17px] font-semibold text-[#1E261F] group-hover:text-[#1D5B26] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#525D53] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </>
              );

              return (
                <article
                  key={service.title}
                  className="group flex flex-col justify-between bg-white border border-[#E5E8DF] rounded-2xl shadow-xs hover:shadow-md transition-shadow overflow-hidden"
                >
                  <div>
                    {service.to ? (
                      <Link to={service.to} className="block">
                        {imageAndTitle}
                      </Link>
                    ) : (
                      imageAndTitle
                    )}
                  </div>

                  <div className="service-card-footer px-5 pb-5 pt-2">
                    <a
                      href={createWhatsAppUrl(service.message)}
                      target="_blank"
                      rel="noreferrer"
                      className="service-card-cta w-full inline-flex items-center justify-center gap-2 bg-[#EEF4E7] hover:bg-[#1D5B26] text-[#1D5B26] hover:text-white text-sm font-medium py-2.5 px-4 rounded-full transition-colors"
                    >
                      <MessageCircle size={15} className="shrink-0" />
                      <span className="truncate">Request on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next services"
            className="hidden md:flex absolute -right-4 lg:-right-5 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E5E8DF] shadow-sm items-center justify-center text-[#1E261F] hover:bg-[#EEF4E7] hover:text-[#1D5B26] transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {Array.from({ length: maxStart + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Show services slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                startIndex === idx
                  ? "w-6 bg-[#1D5B26]"
                  : "w-2 bg-[#CED7C7] hover:bg-[#9FB295]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
