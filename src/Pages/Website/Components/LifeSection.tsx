import { ArrowRight, Waves, Music, Feather, Sun } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

const highlights = [
  {
    icon: <Waves size={22} />,
    title: "Brahmaputra River Life",
    desc: "Sunrise boat rides, calm waters, and the peaceful rhythm of riverbank mornings.",
  },
  {
    icon: <Music size={22} />,
    title: "Sattriya Culture",
    desc: "Witness centuries-old Sattriya dance and monastic traditions of Majuli.",
  },
  {
    icon: <Feather size={22} />,
    title: "Mask Making",
    desc: "Explore the famous Samaguri Satra mask-making craft passed down generations.",
  },
  {
    icon: <Sun size={22} />,
    title: "Village Evenings",
    desc: "Warm bonfires, folk music, and slow sunsets over paddy fields.",
  },
];

const LifeAtMajuli = () => {
  return (
    <div className="font-sans">
      {/* Banner */}
      <section
        id="life"
        className="relative h-[50vh] flex items-center bg-cover bg-center pt-20"
        style={{ backgroundImage: "url('/images/life-majuli.png')" }}
      >
        <div className="absolute inset-0 bg-[#1a2620]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-2">
            Life at Majuli
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight">
            Nature, Culture <br /> & Serenity
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#F5F0E6] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1a2620] mb-4">
            The Soul of Assam
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Majuli, the world's largest river island, is a place where time slows down.
            From the serene Brahmaputra to vibrant satras and folk traditions, every
            corner tells a story. Stay with us and experience it all up close.
          </p>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="bg-[#F5F0E6] pb-20 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              <div className="w-11 h-11 rounded-full bg-[#2C3E35] text-[#D9B982] flex items-center justify-center mb-4">
                {h.icon}
              </div>
              <h3 className="font-serif text-xl text-[#1a2620] mb-2">{h.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image + Text Split */}
      <section className="relative bg-[#1a2620] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/life-majuli.png"
              alt="Majuli Culture"
              className="w-full h-[400px] object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D9B982] uppercase mb-3">
              Experience It
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">
              Feel the Peace of the Island
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Walk through bamboo groves, visit ancient satras, watch local artisans
              at work, and end your day with a quiet sunset by the river.
            </p>
            <a
              href={createWhatsAppUrl(
                "Hi, I am planning a visit to Majuli and would like to know about local experiences and stay options at Polo Lolad Resort.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D9B982] text-[#2C3E35] text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#c7a66d] transition"
            >
              Plan Your Visit <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifeAtMajuli;