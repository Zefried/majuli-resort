import { ArrowRight, Leaf, Coffee, Utensils } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const dishes = [
  {
    name: "Assamese Thali",
    desc: "Steamed rice, dal, seasonal greens, fish curry and chutney served on banana leaf.",
  },
  {
    name: "Masor Tenga",
    desc: "Light and tangy traditional Assamese fish curry with local herbs.",
  },
  {
    name: "Pitika & Bora",
    desc: "Mashed potato with mustard oil and crispy lentil fritters.",
  },
  {
    name: "Xaak Bhaji",
    desc: "Fresh organic leafy greens picked straight from local village farms.",
  },
];

const FoodDining = () => {
  return (
    <div className="font-sans">
      {/* Banner */}
      <section
        id="food"
        className="relative h-[45vh] flex items-center bg-cover bg-center pt-20"
        style={{ backgroundImage: "url('/images/assamese-dining.png')" }}
      >
        <div className="absolute inset-0 bg-[#1a2620]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-2">
            Food & Dining
          </p>
          <h1 className="font-serif text-4xl md:text-6xl">
            Taste the Authentic Assam
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#F5F0E6] py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1a2620] mb-4">
            Cooked with Love, Served with Tradition
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our kitchen brings you home-style Assamese food made from fresh, local
            and organic ingredients — the way it has been cooked in Majuli for generations.
          </p>
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="bg-[#F5F0E6] pb-20 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
          {dishes.map((d) => (
            <div
              key={d.name}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition flex gap-4"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-[#2C3E35] text-[#D9B982] flex items-center justify-center">
                <Utensils size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#1a2620] mb-1">{d.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Split Section */}
      <section className="bg-[#1a2620] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-3">
              Farm to Table
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">
              Fresh. Local. Organic.
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Most of our vegetables come from nearby village farms, and our fish is
              sourced fresh from the Brahmaputra. Every meal is prepared with mustard oil
              and traditional Assamese spices.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-200 mb-6">
              <span className="flex items-center gap-2">
                <Leaf size={16} className="text-[#D9B982]" /> Organic Produce
              </span>
              <span className="flex items-center gap-2">
                <Coffee size={16} className="text-[#D9B982]" /> Morning Tea
              </span>
            </div>
            <a
              href={createWhatsAppUrl(
                "Hi, I would like to enquire about Assamese meals and dining options at Polo Lolad Resort.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#c7a66d] transition"
            >
              Enquire About Meals <ArrowRight size={15} />
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/assamese-dining.png"
              alt="Assamese Food"
              className="w-full h-[380px] object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FoodDining;