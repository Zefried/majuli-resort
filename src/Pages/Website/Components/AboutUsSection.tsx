import { Target, Eye, ShieldCheck } from "lucide-react";

const teamMembers = [
  {
    name: "Care Operations Lead",
    role: "Founder & Director",
    bio: "Leading Ibhanan's mission to bring dignified, verified home care to families across Guwahati and Assam.",
    image: "/images/elder-support.jpg",
  },
  {
    name: "Senior Nursing Coordinator",
    role: "Head of Clinical Care",
    bio: "Oversees nurse onboarding, post-surgery care plans, and clinical quality checks for every patient.",
    image: "/images/service-nursing.jpg",
  },
  {
    name: "Family Support Manager",
    role: "Caregiver Matching & Welfare",
    bio: "Connects families with the right trained caregiver and provides rapid replacement support.",
    image: "/images/hero-elder-care.jpg",
  },
];

const AboutUsSection = () => {
  return (
    <section id="about" className="bg-white border-y border-[#E5E8DF] py-16 md:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Intro */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-2">
            About Ibhanan Home Care Service
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E261F] leading-tight">
            Built in Guwahati for Families Who Want Trusted Care at Home
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#525D53] leading-relaxed">
            Ibhanan Home Care Service is a Guwahati-based home-care and
            home-healthcare provider dedicated to supporting elderly parents,
            recovering patients, newborns, and busy households. Every caregiver
            and nurse in our network is ID-verified, reference-checked, and
            matched personally by our local team.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          <div className="rounded-3xl bg-[#EEF4E7] border border-[#DCE6D2] p-6 sm:p-8">
            <div className="w-11 h-11 rounded-2xl bg-white text-[#1D5B26] flex items-center justify-center mb-4 shadow-xs">
              <Target size={22} />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#1E261F]">
              Our Mission
            </h3>
            <p className="mt-2.5 text-[15px] text-[#455046] leading-relaxed">
              To deliver compassionate, reliable, and affordable home care and
              healthcare services so elderly loved ones and patients live safely
              with dignity in the comfort of their own homes.
            </p>
          </div>

          <div className="rounded-3xl bg-[#FAF8F3] border border-[#E5E8DF] p-6 sm:p-8">
            <div className="w-11 h-11 rounded-2xl bg-[#EEF4E7] text-[#1D5B26] flex items-center justify-center mb-4">
              <Eye size={22} />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#1E261F]">
              Our Vision
            </h3>
            <p className="mt-2.5 text-[15px] text-[#455046] leading-relaxed">
              To become the most trusted home-care partner across Assam and the
              North East by combining trained local caregivers, transparent
              communication, and heartfelt family support.
            </p>
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-1">
                Our Team
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E261F]">
                People Behind Ibhanan Care
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm text-[#1D5B26] font-medium">
              <ShieldCheck size={17} />
              <span>Local Guwahati Care Team</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="bg-[#FAF8F3] border border-[#E5E8DF] rounded-2xl overflow-hidden shadow-xs"
              >
                <div className="h-52 overflow-hidden bg-[#EAECE6]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-[17px] font-semibold text-[#1E261F]">
                    {member.name}
                  </h4>
                  <p className="text-sm font-medium text-[#1D5B26] mt-0.5">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-sm text-[#525D53] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
