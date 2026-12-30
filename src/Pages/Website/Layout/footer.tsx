import {
  MapPin,
  Phone,
  Mail,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../Components/BrandLogo";
import MobileChatBar from "../Components/MobileChatBar";
import {
  SERVICES_LIST,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "../utils/whatsapp";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z" />
  </svg>
);

const Footer = () => {
  const assistantUrl = SITE_CONFIG.assistantChatUrl;

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About Us", href: "/#about" },
    { name: "Reviews", href: "/#testimonials" },
    { name: "Enquiry", href: "/#enquiry" },
  ];

  const socialItems = [
    { name: "WhatsApp", href: SOCIAL_LINKS.whatsapp, icon: () => <MessageCircle size={16} /> },
    { name: "Facebook", href: SOCIAL_LINKS.facebook, icon: FacebookIcon },
    { name: "Instagram", href: SOCIAL_LINKS.instagram, icon: InstagramIcon },
    { name: "YouTube", href: SOCIAL_LINKS.youtube, icon: YoutubeIcon },
  ];

  return (
    <footer
      id="contact"
      className="relative bg-[#FAF8F3] text-[#1E261F] border-t border-[#E5E8DF] overflow-hidden"
    >
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-0">
          {/* Column 1: Brand + Socials */}
          <div className="lg:col-span-4 lg:pr-8">
            <BrandLogo size="lg" />
            <p className="mt-5 text-[15px] leading-relaxed text-[#525D53] max-w-xs">
              Trusted home care and home-healthcare services in Guwahati &amp;
              beyond for your loved ones.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="w-9 h-9 rounded-full bg-white border border-[#DCE6D2] text-[#1D5B26] hover:bg-[#1D5B26] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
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
                  <Link
                    to={service.href}
                    className="hover:text-[#1D5B26] transition-colors"
                  >
                    {service.name}
                  </Link>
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
                  className="hover:text-[#1D5B26] transition-colors break-all"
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
