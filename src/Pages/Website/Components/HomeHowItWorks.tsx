import { MessageCircle, CalendarCheck, Users, Home, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Send a Request",
    description: "Tell us your care need on WhatsApp.",
    icon: MessageCircle,
  },
  {
    number: "2",
    title: "Discuss & Plan",
    description: "Our team understands your requirements.",
    icon: CalendarCheck,
  },
  {
    number: "3",
    title: "Get Matched",
    description: "We assign a verified and trained caregiver.",
    icon: Users,
  },
  {
    number: "4",
    title: "Care at Home",
    description: "Service begins at your home.",
    icon: Home,
  },
];

const HomeHowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-[#FAF8F3] pb-14 md:pb-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="rounded-3xl bg-[#EEF4E7] border border-[#DFE8D4] px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-3">
              <h2 className="font-serif text-3xl font-medium text-[#1E261F]">
                How It Works
              </h2>
              <p className="mt-2 text-sm text-[#525D53] max-w-[220px]">
                Getting the right care at home is simple and quick.
              </p>
            </div>

            {/* Right 4 Steps */}
            <div className="hiw-timeline lg:col-span-9 grid lg:grid-cols-4 gap-3 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="hiw-timeline-item relative flex flex-col items-center text-center px-2"
                  >
                    <div className="hiw-timeline-icon w-13 h-13 rounded-2xl bg-white border border-[#DCE6D2] shadow-xs flex items-center justify-center text-[#1D5B26] mb-3">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#1E261F]">
                        {step.number}. {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#525D53] max-w-[180px]">
                        {step.description}
                      </p>
                    </div>

                    {index < steps.length - 1 && (
                      <ArrowRight
                        size={16}
                        className="hidden lg:block absolute -right-2.5 top-5 text-[#1D5B26]/60"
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

export default HomeHowItWorks;
