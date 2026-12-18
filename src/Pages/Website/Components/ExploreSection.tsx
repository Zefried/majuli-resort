import { ArrowRight, MapPin, Ship, Landmark, Camera } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const places = [
  {
    icon: <Landmark size={22} />,
    title: "Kamalabari Satra",
    desc: "One of the most prominent monasteries of Majuli, known for its cultural and spiritual heritage.",
  },
  {
    icon: <Camera size={22} />,
    title: "Samaguri Satra",
    desc: "Famous worldwide for traditional mask-making, where artisans craft vibrant masks for folk theatre.",
  },
  {
    icon: <Ship size={22} />,
    title: "Brahmaputra Riverfront",
    desc: "Take a boat ride at sunrise or sunset and watch the island's daily life unfold along the water.",
  },
  {
    icon: <MapPin size={22} />,
    title: "Mishing Villages",
    desc: "Visit traditional Mishing stilt houses and experience the warm hospitality of local communities.",
  },
];

const ExploreMajuli = () => {
  return (
    <div className="font-sans">
      {/* Banner */}
      <section
        id="explore"
        className="relative h-[50vh] flex items-center bg-cover bg-center pt-20"
        style={{ backgroundImage: "url('/images/explore-river.png')" }}
      >
        <div className="absolute inset-0 bg-[#1a2620]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-2">
            Explore Majuli
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight">
            Discover the Island
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#F5F0E6] py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1a2620] mb-4">
            More Than a Destination
          </h2>
          <p className="text-gray-600 leading-relaxed">
            From serene river views to vibrant cultural traditions, Majuli has it all.
            Let us help you explore the island's hidden gems, ancient satras and warm villages.
          </p>
        </div>
      </section>

      {/* Places Grid */}
      <section className="bg-[#F5F0E6] pb-20 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
          {places.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition flex gap-4"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-[#2C3E35] text-[#D9B982] flex items-center justify-center">
                {p.icon}
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#1a2620] mb-1">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Split */}
      <section className="bg-[#1a2620] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/explore-river.png"
              alt="Majuli Island"
              className="w-full h-[380px] object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-3">
              Plan Your Exploration
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">
              Let Us Guide You Around
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Our team can arrange guided tours, boat rides, satra visits and village walks
              so you experience the real Majuli without any hassle.
            </p>
            <a
              href={createWhatsAppUrl(
                "Hi, I would like to plan a Majuli tour. Please share details about guided tours, boat rides, satra visits, and village walks.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#c7a66d] transition"
            >
              Book a Tour <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExploreMajuli;