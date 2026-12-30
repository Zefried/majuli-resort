import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, CheckCircle2, Send } from "lucide-react";
import {
  SERVICES_LIST,
  SITE_CONFIG,
  createWhatsAppUrl,
} from "../utils/whatsapp";

const EnquiryFormSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES_LIST[0].name);
  const [language, setLanguage] = useState("English");
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      `New Care Consultation Request - Ibhanan Home Care`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Preferred Language: ${language}`,
      area ? `Area: ${area}` : "",
      notes ? `Details: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(createWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="enquiry"
      className="bg-white border-t border-[#E5E8DF] py-16 md:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-2">
              Request a Care Consultation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
              Speak With Our Care Team Today
            </h2>
            <p className="mt-4 text-[15px] text-[#525D53] leading-relaxed max-w-md">
              Share your care requirement in English, Assamese, or Hindi. Our
              Guwahati coordinator will call or message you back with verified
              caregiver options and pricing.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.whatsappNumber}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <Phone size={16} />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={createWhatsAppUrl(
                  "Hi Ibhanan Home Care Service, I would like a quick care consultation.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EEF4E7] hover:bg-[#DCE8CE] text-[#1D5B26] text-sm font-semibold transition-colors"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#FAF8F3] border border-[#E5E8DF] p-6 sm:p-8 shadow-xs space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                    Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26]"
                  >
                    {SERVICES_LIST.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                    Preferred Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26]"
                  >
                    <option value="English">English</option>
                    <option value="Assamese (অসমীয়া)">Assamese (অসমীয়া)</option>
                    <option value="Hindi (हिन्दी)">Hindi (हिन्दी)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                  Area / Locality in Guwahati
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Beltola, Dispur, Zoo Road, Six Mile"
                  className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E261F] mb-1.5">
                  Care Requirements (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Shift preference (day/night/live-in), patient condition, or start date..."
                  className="w-full rounded-xl bg-white border border-[#DCE2D6] px-4 py-2.5 text-sm text-[#1E261F] focus:outline-none focus:border-[#1D5B26] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1D5B26] hover:bg-[#14401B] text-white text-sm sm:text-[15px] font-semibold px-7 py-3 rounded-full transition-colors cursor-pointer shadow-sm"
              >
                <Send size={16} />
                <span>Send Consultation Request</span>
              </button>

              {submitted && (
                <div className="flex items-center gap-2 text-sm text-[#1D5B26] bg-[#EEF4E7] border border-[#DCE6D2] rounded-xl px-4 py-3">
                  <CheckCircle2 size={17} className="shrink-0" />
                  <span>
                    Thank you! WhatsApp opened with your enquiry details. You
                    can also call us directly at {SITE_CONFIG.phoneDisplay}.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryFormSection;
