import { Check } from "lucide-react";

const includedItems = [
  "Assistance with daily routines (bathing, dressing, meals)",
  "Medication reminders and basic health monitoring",
  "Mobility and fall-prevention support",
  "Companionship and emotional care",
  "Regular updates to family members",
];

const WhatsIncluded = () => {
  return (
    <section id="whats-included" className="bg-[#FAF8F3] py-16 md:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Photo */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E5E8DF] shadow-sm bg-white">
              <img
                src="/images/elder-support.jpg"
                alt="Elderly woman relaxing peacefully with tea at home"
                className="w-full h-[300px] sm:h-[360px] object-cover object-top"
              />
            </div>
          </div>

          {/* Right Checklist */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-2">
              What&apos;s Included
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
              Complete Elder Care Support
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#525D53] leading-relaxed max-w-lg">
              Personalized, day-to-day care that helps your loved one stay safe,
              comfortable and independent at home.
            </p>

            <ul className="mt-7 space-y-3.5">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#1D5B26] text-white flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={2.6} />
                  </span>
                  <span className="text-[15px] text-[#1E261F] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
