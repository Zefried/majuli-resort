import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rituparna Das",
    location: "Beltola, Guwahati",
    service: "Elderly Care",
    quote:
      "Ibhanan arranged a gentle, punctual caregiver for my mother within two days. Our family finally has peace of mind while at work.",
  },
  {
    name: "Aniruddha Kalita",
    location: "Dispur, Guwahati",
    service: "Home Nursing",
    quote:
      "The home nurse handled my father's post-surgery dressing and vitals monitoring with real professionalism and warmth.",
  },
  {
    name: "Mousumi Baruah",
    location: "Zoo Road, Guwahati",
    service: "Baby Care",
    quote:
      "Very supportive after delivery. Their caregiver took great care of our newborn and helped our whole family settle comfortably.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-[#FAF8F3] py-16 md:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1.5">
            Testimonials &amp; Reviews
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
            Trusted by Families Across Guwahati
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex flex-col justify-between bg-white border border-[#E5E8DF] rounded-2xl p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-[#D99B26]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={20} className="text-[#DCE6D2]" />
                </div>
                <p className="text-[15px] text-[#374138] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0F2EC] flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1E261F]">
                    {review.name}
                  </h3>
                  <p className="text-xs text-[#525D53]">{review.location}</p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#EEF4E7] text-[#1D5B26] shrink-0">
                  {review.service}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
