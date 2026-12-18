import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import { createWhatsAppUrl } from "../utils/whatsapp";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const bookingUrl = createWhatsAppUrl(
    "Hi, I would like to book a stay at Polo Lolad Resort. Please share room availability and rates.",
  );

  const navLinks = [
    { name: "Home", href: "/#home", active: pathname === "/" },
    { name: "The Stay", href: "/stay", active: pathname === "/stay" },
    { name: "Life at Majuli", href: "/life", active: pathname === "/life" },
    { name: "Food & Dining", href: "/food", active: pathname === "/food" },
    { name: "Explore Majuli", href: "/explore", active: pathname === "/explore" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-black/60 to-transparent">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3 text-white">
          <div className="border border-[#D9B982] rounded p-1.5">
            {/* Simple hut icon / logo placeholder */}
            <svg className="w-8 h-8 text-[#D9B982]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-7 9 7M5 10v10h14V10M9 20v-6h6v6" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="font-serif text-xl tracking-wide text-[#F5F0E6]">Polo Lolad</h1>
            <p className="text-[10px] tracking-[0.25em] text-[#D9B982] uppercase">Resort</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm tracking-wide transition-colors ${
                link.active
                  ? "text-white border-b-2 border-[#D9B982] pb-1"
                  : "text-gray-200 hover:text-[#D9B982]"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#c7a66d] transition"
          >
            Book Your Stay
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#1a1a1a]/95 backdrop-blur-md px-6 py-6 flex flex-col gap-4 border-t border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-base ${
                link.active ? "text-[#D9B982] font-semibold" : "text-gray-200"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-[#D9B982] text-[#2C3E35] font-medium px-5 py-3 rounded-full"
          >
            Book Your Stay <ArrowRight size={16} />
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;