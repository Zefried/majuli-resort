import { Heart, Pill, Dumbbell, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Daily Assistance",
    icon: Heart,
  },
  {
    title: "Medication Support",
    icon: Pill,
  },
  {
    title: "Mobility & Activity Support",
    icon: Dumbbell,
  },
  {
    title: "Safety & Companionship",
    icon: ShieldCheck,
  },
];

const FeaturesStrip = () => {
  return (
    <section
      id="services"
      className="bg-white border-b border-[#E5E8DF]"
      aria-label="Core Elder Care Services"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-7">
        <div className="mobile-grid-2 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3.5 lg:px-6 ${
                  idx !== 0 ? "lg:border-l lg:border-[#E5E8DF]" : "lg:pl-0"
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EEF4E7] flex items-center justify-center shrink-0 text-[#1D5B26]">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <span className="text-[15px] font-medium text-[#1E261F] leading-snug">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesStrip;
