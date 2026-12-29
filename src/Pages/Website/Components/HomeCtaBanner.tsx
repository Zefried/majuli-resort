import { MessageCircle, ArrowRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const HomeCtaBanner = () => {
  const whatsappUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, I need care at home in Guwahati. Please help me get started.",
  );

  return (
    <section className="bg-[#FAF8F3] pb-14 md:pb-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D5B26] via-[#1B5323] to-[#133D19] px-6 py-7 sm:px-10 sm:py-8 shadow-md">
          <div
            className="pointer-events-none absolute -left-8 -top-10 w-56 h-56 rounded-full bg-[#4F9A45]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-snug">
                Need Care at Home?
              </h2>
              <p className="mt-1.5 text-sm sm:text-[15px] text-white/85 max-w-lg">
                Talk to our care team on WhatsApp and get started today.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] text-sm sm:text-[15px] font-semibold px-6 py-3 rounded-full transition-colors shrink-0 shadow-sm"
            >
              <MessageCircle size={18} />
              <span>Request Care on WhatsApp</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCtaBanner;
