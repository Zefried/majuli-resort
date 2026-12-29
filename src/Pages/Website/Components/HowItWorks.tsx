import { MessageCircle, CalendarCheck, Home, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Tell Us Your Need",
    description: "Share your requirements with our assistant.",
    icon: MessageCircle,
  },
  {
    number: "2",
    title: "Get a Care Plan",
    description: "We suggest the right caregiver and plan.",
    icon: CalendarCheck,
  },
  {
    number: "3",
    title: "Care Begins",
    description: "A verified caregiver starts at your home.",
    icon: Home,
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-[#FAF8F3] pb-16 md:pb-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="rounded-3xl bg-[#EEF4E7] border border-[#DFE8D4] px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-3">
              <h2 className="font-serif text-3xl font-medium text-[#1E261F]">
                How It Works
              </h2>
              <p className="mt-2 text-sm text-[#525D53]">
                Get started in just a few simple steps.
              </p>
            </div>

            {/* Right Steps */}
            <div className="hiw-timeline lg:col-span-9 grid md:grid-cols-3 gap-4 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="hiw-timeline-item relative flex flex-col items-center text-center px-3"
                  >
                    <div className="hiw-timeline-icon w-14 h-14 rounded-2xl bg-white border border-[#DCE6D2] shadow-xs flex items-center justify-center text-[#1D5B26] mb-3.5">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#1E261F]">
                        {step.number}. {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#525D53] max-w-[200px]">
                        {step.description}
                      </p>
                    </div>

                    {/* Desktop Arrow Connector */}
                    {index < steps.length - 1 && (
                      <ArrowRight
                        size={18}
                        className="hidden md:block absolute -right-3 top-5 text-[#1D5B26]/60"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
