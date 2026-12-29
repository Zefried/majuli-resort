import { MapPin, Phone, Mail, Sparkles, ArrowRight } from "lucide-react";
import BrandLogo from "../Components/BrandLogo";
import MobileChatBar from "../Components/MobileChatBar";
import {
  SERVICES_LIST,
  SITE_CONFIG,
  createWhatsAppUrl,
} from "../utils/whatsapp";

const Footer = () => {
  const assistantUrl = createWhatsAppUrl(
    "Hi Ibhanan Assistant, I need help choosing the right home care service in Guwahati.",
  );

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      id="contact"
      className="relative bg-[#FAF8F3] text-[#1E261F] border-t border-[#E5E8DF] overflow-hidden"
    >
      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-0">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <BrandLogo size="lg" />
            <p className="mt-5 text-[15px] leading-relaxed text-[#525D53] max-w-xs">
              Trusted home care services in Guwahati for your loved ones.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#E5E8DF] lg:pl-8">
            <h3 className="text-[17px] font-semibold text-[#1D5B26] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#374138]">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#1D5B26] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 lg:border-l lg:border-[#E5E8DF] lg:pl-8">
            <h3 className="text-[17px] font-semibold text-[#1D5B26] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#374138]">
              {SERVICES_LIST.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="hover:text-[#1D5B26] transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-3 lg:border-l lg:border-[#E5E8DF] lg:pl-8">
            <h3 className="text-[17px] font-semibold text-[#1D5B26] mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-[15px] text-[#374138]">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-[#1D5B26] shrink-0" />
                <span>{SITE_CONFIG.city}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#1D5B26] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.whatsappNumber}`}
                  className="hover:text-[#1D5B26] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#1D5B26] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#1D5B26] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>

            <a
              href={assistantUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm font-medium px-5 py-3 rounded-full transition-colors shadow-sm"
            >
              <Sparkles size={16} />
              <span>Chat with Ibhanan Assistant</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#E5E8DF] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#525D53]">
          <p>
            © {SITE_CONFIG.year} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-[#1D5B26] transition-colors">
              Privacy Policy
            </a>
            <span className="text-[#C9D1C2]" aria-hidden="true">
              |
            </span>
            <a href="#contact" className="hover:text-[#1D5B26] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Sage Wave Decoration */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 block -mt-6 pointer-events-none select-none"
        aria-hidden="true"
      >
        <path
          d="M0,48 C240,18 480,68 720,42 C960,16 1200,56 1440,28 L1440,72 L0,72 Z"
          fill="#EBF2E2"
        />
        <path
          d="M0,60 C320,38 640,70 960,48 C1180,34 1340,48 1440,42 L1440,72 L0,72 Z"
          fill="#E1ECD4"
          opacity="0.7"
        />
      </svg>
      <MobileChatBar />
    </footer>
  );
};

export default Footer;
