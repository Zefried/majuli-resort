import { MapPin, Leaf, MessageCircle, Camera, Share2, ArrowRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const Footer = () => {
  const enquiryUrl = createWhatsAppUrl(
    "Hi, I have a question about booking a stay at Polo Lolad Resort. Please help me with the details.",
  );

  return (
    <footer id="book" className="relative text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/river-morning.png')",
        }}
      />
      <div className="absolute inset-0 bg-[#1a2620]/80" />

      {/* Top Wavy/Curved Border effect (optional subtle) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        
        {/* CTA Center Section */}
        <div className="text-center max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-[1px] w-12 bg-[#D9B982]/60" />
            <p className="text-[11px] tracking-[0.2em] text-[#D9B982] uppercase">
              Your Majuli Escape Awaits
            </p>
            <span className="h-[1px] w-12 bg-[#D9B982]/60" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl text-[#F5F0E6] mb-6">
            Book Your Stay Today
          </h2>

          <a
            href={enquiryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] font-medium px-6 py-3 rounded-full hover:bg-[#c7a66d] transition text-sm"
          >
            Contact Us <ArrowRight size={16} />
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10" />

        {/* Bottom Contact Info & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-200">
          
          {/* Address */}
          <div className="flex items-start gap-2 text-center md:text-left">
            <MapPin size={18} className="text-[#D9B982] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              2 No. Phutuki, Garamur Satra Road,<br />
              Majuli, Assam – 785104
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2">
            <MessageCircle size={18} className="text-[#D9B982]" />
            <a
              href={createWhatsAppUrl(
                "Hi, I would like to enquire about Polo Lolad Resort.",
              )}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D9B982] transition"
            >
              +91 60009 83575
            </a>
          </div>

          {/* Brand */}
          <div className="flex items-center gap-2">
            <Leaf size={18} className="text-[#D9B982]" />
            <span className="font-serif text-[#F5F0E6]">Polo Lolad Resort</span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href={createWhatsAppUrl(
                "Hi, I would like to enquire about Polo Lolad Resort.",
              )}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#D9B982] hover:text-[#2C3E35] transition"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#D9B982] hover:text-[#2C3E35] transition"
            >
              <Share2 size={16} />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#D9B982] hover:text-[#2C3E35] transition"
            >
              <Camera size={16} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;