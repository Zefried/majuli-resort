import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import "../website.css";
import "../responsive.css";
import Seo from "../Components/Seo";
import Header from "../Layout/header";
import AboutUsSection from "../Components/AboutUsSection";
import EnquiryFormSection from "../Components/EnquiryFormSection";
import Footer from "../Layout/footer";
import { SITE_CONFIG, SOCIAL_LINKS } from "../utils/whatsapp";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const About = () => {
  return (
    <div className="website min-h-screen bg-[#FAF8F3] text-[#1E261F]">
      <Seo
        title="About Us | Ibhanan Home Care Service, Guwahati"
        description="Learn about Ibhanan Home Care Service's mission, vision, and dedicated caregiving team serving families across Guwahati and Assam."
      />
      <Header />

      <main className="font-sans">
        {/* Page Header */}
        <section className="bg-[#FAF8F3] border-b border-[#E5E8DF] py-12 md:py-16">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] px-3.5 py-1 text-xs font-medium text-[#1D5B26] mb-5">
                <span>Home</span>
                <span className="text-[#7A8B7C]">&rsaquo;</span>
                <span>About Us</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1E261F] leading-tight">
                About <em className="italic text-[#1D5B26]">Ibhanan</em> Home Care
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#455046] leading-relaxed max-w-2xl">
                Serving Guwahati and Assam with verified caregivers, skilled home
                nurses, and compassionate family-first support.
              </p>

              {/* Direct Connect + Social Media Icons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] border border-[#C6D2BE] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  <FacebookIcon />
                  <span>Facebook</span>
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF4E7] text-[#1D5B26] border border-[#C6D2BE] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.whatsappNumber}`}
                  className="inline-flex items-center gap-2 bg-[#EEF4E7] hover:bg-[#DCE8CE] text-[#1D5B26] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  <Phone size={16} />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <AboutUsSection />
        <EnquiryFormSection />
      </main>

      <Footer />
    </div>
  );
};

export default About;
