import { CalendarDays, Sun, Moon, ArrowRight } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const plans = [
  {
    title: "Day Care",
    description: "Support for a few hours daily.",
    icon: CalendarDays,
    message:
      "Hi Ibhanan Home Care Service, I would like details and pricing for the Day Care plan.",
  },
  {
    title: "Full Day Care",
    description: "Complete daytime assistance.",
    icon: Sun,
    message:
      "Hi Ibhanan Home Care Service, I would like details and pricing for the Full Day Care plan.",
  },
  {
    title: "Live-in Care",
    description: "Round-the-clock care and support.",
    icon: Moon,
    message:
      "Hi Ibhanan Home Care Service, I would like details and pricing for the Live-in Care plan.",
  },
];

const CarePlans = () => {
  return (
    <section id="elder-care" className="bg-[#FAF8F3] pb-14 md:pb-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1.5">
              Service Plans
            </p>
            <h2 className="font-serif text-3xl sm:text-[34px] font-medium text-[#1E261F] leading-tight">
              Choose a Care Plan
            </h2>
          </div>
          <p className="text-sm text-[#525D53]">
            Flexible plans based on your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <a
                key={plan.title}
                href={createWhatsAppUrl(plan.message)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 bg-white border border-[#E5E8DF] hover:border-[#1D5B26]/40 rounded-2xl px-5 py-5 transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF4E7] text-[#1D5B26] flex items-center justify-center shrink-0">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#1E261F]">
                      {plan.title}
                    </h3>
                    <p className="text-sm text-[#525D53] mt-0.5">
                      {plan.description}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-[#1D5B26] shrink-0 transition-transform group-hover:translate-x-1"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CarePlans;
