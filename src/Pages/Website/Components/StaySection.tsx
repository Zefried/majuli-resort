import { ArrowRight, Wifi, Utensils, Flame, Binoculars, Users } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const cottages = [
  {
    title: "Deluxe Thatched Cottage",
    price: "₹1,200 per head / night",
    guests: "2 Guests",
    image: "/stayImage/deluxe-cottage.png",
    desc: "Traditional bamboo & mud walls with modern bed, attached bath, and garden view.",
  },
  {
    title: "Family Cottage",
    price: "₹800 per head / night",
    guests: "4 Guests",
    image: "/images/stay-room.png",
    desc: "Spacious cottage for families with extra bedding and a private sit-out veranda.",
  },
  {
    title: "Riverside Cottage",
    price: "₹800 per head / night",
    guests: "2 Guests",
    image: "/stayImage/riverside-cottage.png",
    desc: "Wake up to Brahmaputra river views with warm lantern lighting and peaceful vibes.",
  },
];

const amenities = [
  { icon: <Wifi size={20} />, label: "Free Wi-Fi" },
  { icon: <Utensils size={20} />, label: "Local Assamese Meals" },
  { icon: <Flame size={20} />, label: "Evening Bonfire" },
  { icon: <Binoculars size={20} />, label: "Island Tours" },
];

const Stay = () => {
  return (
    <div className="font-sans">
      {/* Page Banner */}
      <section
        id="stay"
        className="relative h-[45vh] flex items-center bg-cover bg-center pt-20"
        style={{ backgroundImage: "url('/stayImage/deluxe-cottage.png')" }}
      >
        <div className="absolute inset-0 bg-[#1a2620]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-2">
            The Stay
          </p>
          <h1 className="font-serif text-4xl md:text-6xl">Cozy Cottages</h1>
        </div>
      </section>

      {/* Cottages Grid */}
      <section className="bg-[#F5F0E6] py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {cottages.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col"
            >
              <img src={c.image} alt={c.title} className="w-full h-56 object-cover" />
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl text-[#1a2620] mb-1">{c.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Users size={15} /> {c.guests}
                </div>
                <p className="text-gray-600 text-sm mb-5 flex-1">{c.desc}</p>
                <div className="flex items-center justify-between border-t pt-4">
                  <span className="font-semibold text-[#2C3E35] text-sm">{c.price}</span>
                  <a
                    href={createWhatsAppUrl(
                      `Hi, I am interested in booking the ${c.title} at Polo Lolad Resort. Please share availability and pricing.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 bg-[#D9B982] text-[#2C3E35] text-xs font-medium px-4 py-2 rounded-full hover:bg-[#c7a66d] transition"
                  >
                    Book <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Note */}
        <p className="text-center text-xs text-gray-500 mt-8">
          Deluxe Thatched Cottage: ₹1,200 per head/night. Family and Riverside Cottages: ₹800 per head/night.
        </p>
      </section>

      {/* Amenities */}
      <section className="bg-[#1a2620] text-white py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-10">
            Comfort in the Lap of Nature
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {amenities.map((a) => (
              <div key={a.label} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-[#D9B982] text-[#D9B982] flex items-center justify-center">
                  {a.icon}
                </div>
                <span className="text-sm text-gray-200">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stay;