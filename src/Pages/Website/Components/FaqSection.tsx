import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How do you verify your caregivers?",
    answer:
      "Every caregiver goes through government ID verification, address checks, reference screening, and an in-person skill assessment before being assigned to a family.",
  },
  {
    question: "Can I choose a male or female caregiver?",
    answer:
      "Yes, you can specify your preference for a male or female caregiver based on your loved one's comfort and care requirements.",
  },
  {
    question: "What is the minimum service duration?",
    answer:
      "We offer flexible options ranging from a few hours of Day Care to Full Day (12-hour) and Live-in (24-hour) care plans. Speak with our assistant to find the best fit.",
  },
  {
    question: "Can I change or replace a caregiver later?",
    answer:
      "Yes. If you ever need a replacement due to schedule changes or preference, our team will arrange a suitable alternative promptly at no extra hassle.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-[#FAF8F3] pb-16 md:pb-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Title */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#E5E8DF] rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#FAFBF8] transition-colors"
                  >
                    <span className="text-[15px] font-medium text-[#1E261F]">
                      {faq.question}
                    </span>
                    <span className="text-[#1D5B26] shrink-0">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-[#525D53] leading-relaxed border-t border-[#F0F2EC]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
