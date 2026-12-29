import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import {
  Sparkles,
  Heart,
  Pill,
  Dumbbell,
  ShieldCheck,
  Check,
  CalendarDays,
  Sun,
  Moon,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";
import "../website.css";
import "../responsive.css";
import Seo from "../Components/Seo";
import Header from "../Layout/header";
import HowItWorks from "../Components/HowItWorks";
import AssistantBanner from "../Components/AssistantBanner";
import Footer from "../Layout/footer";
import { SERVICES_DATA } from "../data/servicesData";
import { createWhatsAppUrl } from "../utils/whatsapp";

const featureIcons = [Heart, Pill, Dumbbell, ShieldCheck];
const planIcons = [CalendarDays, Sun, Moon];

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const service = slug ? SERVICES_DATA[slug] : undefined;
  if (!service) {
    return <Navigate to="/" replace />;
  }

  const chatUrl = createWhatsAppUrl(
    `Hi Ibhanan Assistant, I would like to learn about ${service.name} services in Guwahati.`,
  );
  const callbackUrl = createWhatsAppUrl(
    `Hi Ibhanan Home Care Service, please call me back regarding ${service.name}.`,
  );

  return (
    <div className="website min-h-screen bg-[#FAF8F3] text-[#1E261F]">
      <Seo title={service.seoTitle} description={service.seoDescription} />
      <Header />

      <main className="font-sans">
        {/* Hero */}
        <section className="hero-mobile-compact relative overflow-hidden bg-[#FAF8F3] border-b border-[#E5E8DF]">
          <div
            className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[55%] overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={service.heroImage}
              alt=""
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-y-0 left-0 w-32 lg:w-44 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/60 to-transparent" />
          </div>

          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-10 pb-12 md:py-16 lg:py-20">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] px-3.5 py-1 text-xs font-medium text-[#1D5B26] mb-6">
                <span>Services</span>
                <span className="text-[#7A8B7C]">&rsaquo;</span>
                <span>{service.name}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-medium tracking-tight leading-[1.08] text-[#1E261F]">
                {service.heroTitle}
                <span className="block italic text-[#1D5B26] mt-1">
                  {service.heroAccent}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#455046] leading-relaxed max-w-md">
                {service.heroSubtitle}
              </p>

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

            <div className="md:hidden mt-8 overflow-hidden rounded-2xl border border-[#E5E8DF] shadow-sm">
              <img
                src={service.heroImage}
                alt={service.name}
                className="w-full h-64 object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Features Strip */}
        <section className="bg-white border-b border-[#E5E8DF]">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-7">
            <div className="mobile-grid-2 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0">
              {service.features.map((label, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <div
                    key={label}
                    className={`flex items-center gap-3.5 lg:px-6 ${
                      idx !== 0 ? "lg:border-l lg:border-[#E5E8DF]" : "lg:pl-0"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF4E7] flex items-center justify-center shrink-0 text-[#1D5B26]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <span className="text-[15px] font-medium text-[#1E261F] leading-snug">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section id="whats-included" className="bg-[#FAF8F3] py-16 md:py-20">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#E5E8DF] shadow-sm bg-white">
                  <img
                    src={service.supportImage}
                    alt={service.includedTitle}
                    className="w-full h-[300px] sm:h-[360px] object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-2">
                  What&apos;s Included
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
                  {service.includedTitle}
                </h2>
                <p className="mt-4 text-[15px] sm:text-base text-[#525D53] leading-relaxed max-w-lg">
                  {service.includedSubtitle}
                </p>
                <ul className="mt-7 space-y-3.5">
                  {service.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 w-6 h-6 rounded-full bg-[#1D5B26] text-white flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={2.6} />
                      </span>
                      <span className="text-[15px] text-[#1E261F] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Service Plans */}
        <section className="bg-[#FAF8F3] pb-14 md:pb-16">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1.5">
                  Service Plans
                </p>
                <h2 className="font-serif text-3xl sm:text-[34px] font-medium text-[#1E261F] leading-tight">
                  Choose a Care Plan
                </h2>
              </div>
              <p className="text-sm text-[#525D53]">
                Flexible plans based on your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {service.plans.map((plan, idx) => {
                const Icon = planIcons[idx % planIcons.length];
                return (
                  <a
                    key={plan.title}
                    href={createWhatsAppUrl(plan.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 bg-white border border-[#E5E8DF] hover:border-[#1D5B26]/40 rounded-2xl px-5 py-5 transition-all hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#EEF4E7] text-[#1D5B26] flex items-center justify-center shrink-0">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#1E261F]">
                          {plan.title}
                        </h3>
                        <p className="text-sm text-[#525D53] mt-0.5">
                          {plan.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-[#1D5B26] shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <HowItWorks />

        {/* FAQ */}
        <section className="bg-[#FAF8F3] pb-16 md:pb-20">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="bg-white border border-[#E5E8DF] rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#FAFBF8] transition-colors"
                      >
                        <span className="text-[15px] font-medium text-[#1E261F]">
                          {faq.question}
                        </span>
                        <span className="text-[#1D5B26] shrink-0">
                          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-sm text-[#525D53] leading-relaxed border-t border-[#F0F2EC]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <AssistantBanner />
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
