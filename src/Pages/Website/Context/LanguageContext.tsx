import { createContext, useContext, useState, type ReactNode } from "react";

export type SiteLang = "en" | "as" | "hi";

type CopyMap = {
  locationPill: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  ctaConsult: string;
  ctaCall: string;
  ctaWhatsapp: string;
  servicesEyebrow: string;
  servicesHeading: string;
  servicesSubtitle: string;
  aiTitle: string;
  aiSubtitle: string;
  aiButton: string;
};

export const SITE_COPY: Record<SiteLang, CopyMap> = {
  en: {
    locationPill: "Home Care in Guwahati & Beyond",
    heroTitleStart: "Compassionate Home Care",
    heroTitleAccent: "for Your Loved Ones.",
    heroSubtitle:
      "Professional home-care and home-healthcare support for elderly people, patients, families and children in Guwahati and beyond.",
    ctaConsult: "Request a Care Consultation",
    ctaCall: "Call Now",
    ctaWhatsapp: "WhatsApp",
    servicesEyebrow: "Our Services",
    servicesHeading: "Choose the Care You Need",
    servicesSubtitle:
      "Reliable, personalized and home-based care services in Guwahati.",
    aiTitle: "Experience Ibhanan Assistant",
    aiSubtitle:
      "Chat in English, অসমীয়া or हिन्दी for care plans, pricing & availability.",
    aiButton: "Chat with Ibhanan",
  },
  as: {
    locationPill: "গুৱাহাটী আৰু সমীপৱৰ্তী অঞ্চলত ঘৰুৱা সেৱা",
    heroTitleStart: "আপোনাৰ আপোনজনৰ বাবে",
    heroTitleAccent: "সহানুভূতিশীল ঘৰুৱা যত্ন।",
    heroSubtitle:
      "গুৱাহাটীত জ্যেষ্ঠ নাগৰিক, ৰোগী, পৰিয়াল আৰু শিশুৰ বাবে পেছাদাৰী আৰু বিশ্বাসযোগ্য ঘৰুৱা স্বাস্থ্যসেৱা।",
    ctaConsult: "পৰামৰ্শ বিচাৰক",
    ctaCall: "কল কৰক",
    ctaWhatsapp: "হোৱাটছএপ",
    servicesEyebrow: "আমাৰ সেৱাসমূহ",
    servicesHeading: "আপোনাৰ প্ৰয়োজনীয় সেৱা বাছনি কৰক",
    servicesSubtitle:
      "গুৱাহাটীত নিৰ্ভৰযোগ্য আৰু ব্যক্তিগত ঘৰুৱা যত্ন সেৱা।",
    aiTitle: "ইভানান সহায়ক",
    aiSubtitle:
      "ইংৰাজী, অসমীয়া বা হিন্দীত সেৱা, মূল্য আৰু উপলব্ধতা জানক।",
    aiButton: "কথা পাতক",
  },
  hi: {
    locationPill: "गुवाहाटी और आसपास होम केयर सेवा",
    heroTitleStart: "आपके अपनों के लिए",
    heroTitleAccent: "संवेदनशील होम केयर।",
    heroSubtitle:
      "गुवाहाटी में बुज़ुर्गों, मरीजों, परिवारों और बच्चों के लिए प्रोफेशनल और भरोसेमंद होम-हेल्थकेयर सपोर्ट।",
    ctaConsult: "केयर कंसल्टेशन बुक करें",
    ctaCall: "कॉल करें",
    ctaWhatsapp: "व्हाट्सऐप",
    servicesEyebrow: "हमारी सेवाएँ",
    servicesHeading: "अपनी ज़रूरत की सेवा चुनें",
    servicesSubtitle:
      "गुवाहाटी में भरोसेमंद और व्यक्तिगत होम केयर सेवाएँ।",
    aiTitle: "इभानन असिस्टेंट",
    aiSubtitle:
      "English, অসমীয়া या हिन्दी में केयर प्लान, फीस और उपलब्धता जानें।",
    aiButton: "चैट करें",
  },
};

type LanguageContextValue = {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
  t: CopyMap;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: SITE_COPY.en,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<SiteLang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: SITE_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useSiteLanguage = () => useContext(LanguageContext);
