import { Sparkles, ArrowUpRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const MobileChatBar = () => {
  const chatUrl = createWhatsAppUrl(
    "Hi Ibhanan Assistant, I would like personalized home care options, pricing, and availability in Guwahati.",
  );

  return (
    <div
      className="ibhanan-ai-dock"
      role="region"
      aria-label="Ibhanan AI Care Assistant"
    >
      <div className="ibhanan-ai-bar">
        {/* Layered glowing emerald & warm sage aurora waves */}
        <div className="ibhanan-ai-aurora" aria-hidden="true" />

        <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-7 py-3 sm:py-4">
          {/* Left Copy */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-[#B8F27D] shrink-0" />
              <h3 className="text-[15px] sm:text-lg font-semibold text-white tracking-tight truncate">
                Experience Ibhanan Assistant
              </h3>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-white/80 truncate hidden sm:block">
              Get personalized home care plans, pricing &amp; caregiver availability in seconds.
            </p>
            <p className="mt-0.5 text-[11px] text-white/80 truncate sm:hidden">
              Care plans, pricing &amp; availability in seconds.
            </p>
          </div>

          {/* Right White Pill CTA */}
          <a
            href={chatUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#EEF4E7] text-[#112A15] text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-colors shrink-0 shadow-sm"
          >
            <span className="hidden sm:inline">Chat with Ibhanan</span>
            <span className="sm:hidden">Chat</span>
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileChatBar;
