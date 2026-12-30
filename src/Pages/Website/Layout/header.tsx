import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "../Components/BrandLogo";
import {
  SERVICES_LIST,
  SITE_CONFIG,
  createWhatsAppUrl,
} from "../utils/whatsapp";
import {
  useSiteLanguage,
  type SiteLang,
} from "../Context/LanguageContext";

const LANG_OPTIONS: { code: SiteLang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "as", label: "অসমীয়া" },
  { code: "hi", label: "हिन्दी" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { lang, setLang } = useSiteLanguage();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isServicePage = pathname.startsWith("/services");

  const requestCareUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, I would like to request a care consultation for a family member.",
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "About Us", to: "/about", active: isAbout },
    { name: "Reviews", href: isHome ? "#testimonials" : "/#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E5E8DF]">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" aria-label="Ibhanan Home Care Service Home" className="shrink-0">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#1E261F]">
          <Link
            to="/"
            className={`transition-colors ${
              isHome
                ? "text-[#1D5B26] border-b-2 border-[#1D5B26] pb-0.5"
                : "hover:text-[#1D5B26]"
            }`}
          >
            Home
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                isServicePage
                  ? "text-[#1D5B26] border-b-2 border-[#1D5B26] pb-0.5"
                  : "hover:text-[#1D5B26]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 mt-3 w-64 rounded-2xl bg-white border border-[#E5E8DF] shadow-lg py-2 z-50">
                {SERVICES_LIST.map((service) => (
                  <Link
                    key={service.name}
                    to={service.href}
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[#1E261F] hover:bg-[#EEF4E7] hover:text-[#1D5B26] transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) =>
            link.to ? (
              <Link
                key={link.name}
                to={link.to}
                className={`transition-colors ${
                  link.active
                    ? "text-[#1D5B26] border-b-2 border-[#1D5B26] pb-0.5"
                    : "hover:text-[#1D5B26]"
                }`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#1D5B26] transition-colors"
              >
                {link.name}
              </a>
            ),
          )}
        </nav>

        {/* Right Controls: Language Switcher + Call + Request Care */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {/* Compact Language Switcher */}
          <div
            className="inline-flex items-center rounded-full bg-[#EEF4E7] p-0.5 border border-[#DCE6D2]"
            role="group"
            aria-label="Language selector"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  lang === opt.code
                    ? "bg-white text-[#1D5B26] shadow-xs"
                    : "text-[#525D53] hover:text-[#1D5B26]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <a
            href={`tel:${SITE_CONFIG.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C6D2BE] bg-white hover:bg-[#EEF4E7] text-[#1D5B26] text-sm font-medium transition-colors"
          >
            <Phone size={15} />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <a
            href={requestCareUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-lg text-[#1D5B26] hover:bg-[#EEF4E7] transition-colors"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F3] border-t border-[#E5E8DF] px-5 py-5 flex flex-col gap-3 shadow-sm">
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-1.5 pb-2 border-b border-[#E5E8DF]">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`flex-1 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  lang === opt.code
                    ? "bg-[#1D5B26] text-white"
                    : "bg-[#EEF4E7] text-[#525D53]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 text-base font-medium text-[#1E261F] hover:text-[#1D5B26]"
          >
            Home
          </Link>

          <div className="border-y border-[#E5E8DF] py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1D5B26] mb-2">
              Services
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SERVICES_LIST.map((service) => (
                <Link
                  key={service.name}
                  to={service.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#525D53] hover:text-[#1D5B26] py-1"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.map((link) =>
            link.to ? (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[#1E261F] hover:text-[#1D5B26]"
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[#1E261F] hover:text-[#1D5B26]"
              >
                {link.name}
              </a>
            ),
          )}

          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.whatsappNumber}`}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-white border border-[#C6D2BE] text-[#1D5B26] font-medium px-4 py-2.5 rounded-full text-sm"
            >
              <Phone size={16} />
              <span>Call</span>
            </a>
            <a
              href={requestCareUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-[#1D5B26] text-white font-medium px-4 py-2.5 rounded-full text-sm"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
