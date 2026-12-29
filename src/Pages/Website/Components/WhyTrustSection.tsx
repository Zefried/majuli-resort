import { ShieldCheck, Heart, RefreshCw, Headphones } from "lucide-react";

const reasons = [
  {
    title: "Verified Caregivers",
    description: "Trained, screened and trustworthy.",
    icon: ShieldCheck,
  },
  {
    title: "Personalized Care",
    description: "Care plans suited to your loved one's needs.",
    icon: Heart,
  },
  {
    title: "Replacement Support",
    description: "Quick and hassle-free substitute, if needed.",
    icon: RefreshCw,
  },
  {
    title: "Local Assistance",
    description: "A responsive team based in Guwahati.",
    icon: Headphones,
  },
];

const WhyTrustSection = () => {
  return (
    <section id="about" className="bg-[#FAF8F3] pb-14 md:pb-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1.5">
            Why Families Trust Ibhanan
          </p>
          <h2 className="font-serif text-3xl sm:text-[34px] font-medium text-[#1E261F] leading-tight">
            A Caring Partner You Can Rely On
          </h2>
        </div>

        <div className="mobile-grid-2 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3.5 lg:px-6 ${
                  idx !== 0 ? "lg:border-l lg:border-[#E5E8DF]" : "lg:pl-0"
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-[#EEF4E7] flex items-center justify-center shrink-0 text-[#1D5B26]">
                  <Icon size={21} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1E261F]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#525D53] leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyTrustSection;
