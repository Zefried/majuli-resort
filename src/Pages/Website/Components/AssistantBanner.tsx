import { Sparkles, ArrowRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const AssistantBanner = () => {
  const chatUrl = createWhatsAppUrl(
    "Hi Ibhanan Assistant, please share personalized care options, pricing, and availability.",
  );

  return (
    <section className="bg-[#FAF8F3] pb-16 md:pb-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D5B26] via-[#1B5323] to-[#133D19] px-6 py-7 sm:px-10 sm:py-8 shadow-md">
          {/* Subtle decorative glow */}
          <div
            className="pointer-events-none absolute -left-10 -top-12 w-56 h-56 rounded-full bg-[#4F9A45]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center shrink-0 text-[#DDF0CA]">
                <Sparkles size={26} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                  Instant Chat with{" "}
                  <span className="text-[#9EE06E]">Ibhanan Assistant</span>
                </h2>
                <p className="mt-1 text-sm sm:text-[15px] text-white/85">
                  Get personalized care options, pricing and availability
                  instantly.
                </p>
              </div>
            </div>

            <a
              href={chatUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] text-sm sm:text-[15px] font-semibold px-6 py-3 rounded-full transition-colors shrink-0 shadow-sm"
            >
              <span>Chat with Ibhanan Assistant</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssistantBanner;
