import { Sparkles, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "../utils/whatsapp";
import { useSiteLanguage } from "../Context/LanguageContext";

const MobileChatBar = () => {
  const { t } = useSiteLanguage();
  const chatUrl = SITE_CONFIG.assistantChatUrl;

  return (
    <div
      className="ibhanan-ai-dock"
      role="region"
      aria-label="Ibhanan AI Care Assistant"
    >
      <div className="ibhanan-ai-bar">
        <div className="ibhanan-ai-aurora" aria-hidden="true" />

        <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-7 py-3 sm:py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-[#B8F27D] shrink-0" />
              <h3 className="text-[15px] sm:text-lg font-semibold text-white tracking-tight truncate">
                {t.aiTitle}
              </h3>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-white/80 truncate hidden sm:block">
              {t.aiSubtitle}
            </p>
            <p className="mt-0.5 text-[11px] text-white/80 truncate sm:hidden">
              English · অসমীয়া · हिन्दी
            </p>
          </div>

          <a
            href={chatUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#EEF4E7] text-[#112A15] text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-colors shrink-0 shadow-sm"
          >
            <span className="hidden sm:inline">{t.aiButton}</span>
            <span className="sm:hidden">Chat</span>
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileChatBar;
