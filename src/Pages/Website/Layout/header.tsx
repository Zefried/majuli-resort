import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "../Components/BrandLogo";
import { SERVICES_LIST, createWhatsAppUrl } from "../utils/whatsapp";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isServicePage = pathname.startsWith("/services");

  const requestCareUrl = createWhatsAppUrl(
    "Hi Ibhanan Home Care Service, I would like to request care for a family member. Please share availability and care options.",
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
    { name: "How It Works", href: isHome ? "#how-it-works" : "/#how-it-works" },
    { name: "About", href: isHome ? "#about" : "/#about" },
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
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#1E261F]">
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

          {/* Services Dropdown */}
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
              <div className="absolute left-0 mt-3 w-56 rounded-2xl bg-white border border-[#E5E8DF] shadow-lg py-2 z-50">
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

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#1D5B26] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:block shrink-0">
          <a
            href={requestCareUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            <MessageCircle size={17} />
            <span>Request Care</span>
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
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium text-[#1E261F] hover:text-[#1D5B26]"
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

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium text-[#1E261F] hover:text-[#1D5B26]"
            >
              {link.name}
            </a>
          ))}

          <a
            href={requestCareUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white font-medium px-5 py-3 rounded-full transition-colors"
          >
            <MessageCircle size={18} />
            <span>Request Care</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
