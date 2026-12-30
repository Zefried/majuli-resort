import { Target, Eye, ShieldCheck } from "lucide-react";

type TeamMember = {
  name: string;
  role: string;
  initials: string;
};

const coreTeam: TeamMember[] = [
  {
    name: "Sasanka Gogoi",
    role: "Founder & Head of Operation",
    initials: "SG",
  },
  {
    name: "Manshi Chetry Gogoi",
    role: "Head - Finance & Accounts",
    initials: "MG",
  },
  {
    name: "Suraj Chetry",
    role: "Head - Digital Media & Marketing",
    initials: "SC",
  },
  {
    name: "Prabhat Chetia",
    role: "Head - Client Relation",
    initials: "PC",
  },
  {
    name: "Rina Daimary",
    role: "Manager (Home Health Care)",
    initials: "RD",
  },
  {
    name: "Nirmali Borah",
    role: "Asst Manager (Home Health Care)",
    initials: "NB",
  },
  {
    name: "Mina Chetry",
    role: "Sr. Executive (Home Health Care)",
    initials: "MC",
  },
  {
    name: "Biju Newar",
    role: "Multi Tasking Staff",
    initials: "BN",
  },
  {
    name: "Rupali Mudi",
    role: "Senior Nursing Staff",
    initials: "RM",
  },
];

const consultants: TeamMember[] = [
  {
    name: "Trishayula Das (Mitali)",
    role: "Consultant",
    initials: "TD",
  },
  {
    name: "Khogen Bonik",
    role: "Consultant",
    initials: "KB",
  },
  {
    name: "Tantush Kumar Nath",
    role: "Consultant",
    initials: "TK",
  },
];

const TeamCard = ({ member }: { member: TeamMember }) => (
  <article className="flex items-center gap-4 bg-[#FAF8F3] border border-[#E5E8DF] hover:border-[#1D5B26]/35 rounded-2xl p-4 sm:p-5 transition-colors">
    <div className="w-12 h-12 rounded-full bg-[#EEF4E7] border border-[#DCE6D2] text-[#1D5B26] font-serif font-semibold text-base flex items-center justify-center shrink-0">
      {member.initials}
    </div>
    <div className="min-w-0">
      <h4 className="text-[15px] sm:text-base font-semibold text-[#1E261F] leading-snug">
        {member.name}
      </h4>
      <p className="text-xs sm:text-sm text-[#1D5B26] font-medium mt-0.5 leading-snug">
        {member.role}
      </p>
    </div>
  </article>
);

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

          {/* Core Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {coreTeam.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>

          {/* Consultants */}
          <div className="mt-10">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5B26] mb-4">
              Consultants
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {consultants.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
