export type ServiceDetailData = {
  slug: string;
  name: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  heroImage: string;
  supportImage: string;
  seoTitle: string;
  seoDescription: string;
  features: string[];
  includedTitle: string;
  includedSubtitle: string;
  includedItems: string[];
  plans: {
    title: string;
    description: string;
    message: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

export const SERVICES_DATA: Record<string, ServiceDetailData> = {
  "home-nursing": {
    slug: "home-nursing",
    name: "Home Nursing",
    heroTitle: "Home Nursing",
    heroAccent: "at Your Door",
    heroSubtitle:
      "Qualified nurses delivering safe clinical care, post-surgery recovery, and monitoring in the comfort of home.",
    heroImage: "/images/service-nursing.jpg",
    supportImage: "/images/service-nursing.jpg",
    seoTitle: "Home Nursing in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Trained and verified home nurses in Guwahati for IV care, wound dressing, injections, vitals monitoring, and post-hospital recovery.",
    features: [
      "IV & Injection Care",
      "Wound & Dressing Care",
      "Vitals & Sugar Monitoring",
      "Post-Surgery Recovery",
    ],
    includedTitle: "Complete Home Nursing Support",
    includedSubtitle:
      "Professional bedside nursing tailored to your doctor's instructions, so recovery happens safely at home.",
    includedItems: [
      "IV drips, injections, and medication administration",
      "Surgical wound cleaning and sterile dressing changes",
      "Regular BP, pulse, oxygen, and blood sugar monitoring",
      "Catheter care, Ryles tube feeding, and tracheostomy support",
      "Daily health logs shared with family and doctors",
    ],
    plans: [
      {
        title: "Visit Care",
        description: "Quick nurse visits for injections or dressing.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for a Home Nursing Visit Care plan.",
      },
      {
        title: "12-Hour Shift",
        description: "Dedicated daytime or night nursing care.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for a 12-Hour Home Nursing plan.",
      },
      {
        title: "24-Hour Live-in",
        description: "Round-the-clock clinical nursing at home.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for a 24-Hour Live-in Home Nursing plan.",
      },
    ],
    faqs: [
      {
        question: "Are your nurses qualified and verified?",
        answer:
          "Yes. Every nurse is ANM/GNM/B.Sc Nursing trained, background-verified, and screened for hands-on clinical experience.",
      },
      {
        question: "Can a nurse visit just for an injection or drip?",
        answer:
          "Yes, we offer flexible single-visit and short-term nursing plans based on your doctor's prescription.",
      },
      {
        question: "Do you handle post-surgery recovery at home?",
        answer:
          "Yes, our nurses assist with wound care, pain medication schedules, mobility checks, and vitals tracking after discharge.",
      },
      {
        question: "Can I request a female or male nurse?",
        answer:
          "Yes, simply mention your preference on WhatsApp and we will match you accordingly.",
      },
    ],
  },

  "patient-care": {
    slug: "patient-care",
    name: "Patient Care",
    heroTitle: "Patient Care",
    heroAccent: "at Home",
    heroSubtitle:
      "Attentive, dignified support for ill, recovering, or bedridden patients right inside your home.",
    heroImage: "/images/service-patient.jpg",
    supportImage: "/images/service-patient.jpg",
    seoTitle: "Patient Care at Home in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Dedicated bedside patient caretakers in Guwahati for bedridden, post-stroke, and recovering patients at home.",
    features: [
      "Bedside Assistance",
      "Hygiene & Feeding Help",
      "Positioning & Mobility",
      "24/7 Attentive Support",
    ],
    includedTitle: "Complete Patient Care Support",
    includedSubtitle:
      "Thoughtful everyday care that keeps recovering and bedridden patients clean, comfortable, and supported.",
    includedItems: [
      "Sponge bath, grooming, diaper, and bed-pan assistance",
      "Feeding support and timely hydration reminders",
      "Regular repositioning to prevent bedsores",
      "Basic mobility assistance and wheelchair transfers",
      "Medication reminders and updates to family members",
    ],
    plans: [
      {
        title: "Day Care",
        description: "Support for a few hours each day.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Patient Care Day Care plan.",
      },
      {
        title: "Full Day Care",
        description: "Complete 12-hour bedside assistance.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Patient Care Full Day plan.",
      },
      {
        title: "Live-in Care",
        description: "Round-the-clock patient support at home.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Patient Care Live-in plan.",
      },
    ],
    faqs: [
      {
        question: "Do caretakers assist bedridden patients?",
        answer:
          "Yes, our attendants are trained in safe lifting, turning, hygiene care, and bedsore prevention for bedridden patients.",
      },
      {
        question: "How quickly can a caretaker start?",
        answer:
          "In most areas of Guwahati, we can assign a verified patient caretaker within 24 to 48 hours.",
      },
      {
        question: "Can I get a replacement if needed?",
        answer:
          "Yes, if a caretaker is unavailable or you need a change, we arrange a swift replacement.",
      },
      {
        question: "Is night-shift care available?",
        answer:
          "Yes, we offer dedicated day, night, and 24-hour live-in patient care shifts.",
      },
    ],
  },

  "bedridden-patient-care": {
    slug: "bedridden-patient-care",
    name: "Bedridden Patient Care",
    heroTitle: "Bedridden Patient",
    heroAccent: "Care at Home",
    heroSubtitle:
      "Dedicated, dignified round-the-clock care for bedridden and immobile loved ones with bedsore prevention and hygiene support.",
    heroImage: "/images/service-patient.jpg",
    supportImage: "/images/service-patient.jpg",
    seoTitle: "Bedridden Patient Care in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Specialized bedridden patient caregivers in Guwahati for turning schedules, bedsore prevention, feeding, catheter hygiene, and 24/7 bedside care.",
    features: [
      "Bedsore Prevention",
      "Sponge Bath & Hygiene",
      "Feeding & Hydration",
      "24/7 Bedside Turning",
    ],
    includedTitle: "Complete Bedridden Care Support",
    includedSubtitle:
      "Compassionate, trained attendants who maintain dignity, comfort, and medical routines for long-term bedridden patients.",
    includedItems: [
      "Scheduled turning and positioning every 2 hours to prevent bedsores",
      "Full bed-bath, oral care, diaper changes, and linen hygiene",
      "Assisted oral or tube feeding support per doctor guidance",
      "Gentle range-of-motion exercises and wheelchair transfers",
      "Daily vitals observation and regular updates to family members",
    ],
    plans: [
      {
        title: "Day Shift (12 hr)",
        description: "Attentive daytime bedside care and hygiene.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Bedridden Patient Day Shift plan.",
      },
      {
        title: "Night Shift (12 hr)",
        description: "Safe overnight turning and monitoring.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Bedridden Patient Night Shift plan.",
      },
      {
        title: "24/7 Live-in Care",
        description: "Round-the-clock dedicated bedridden care.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the 24/7 Bedridden Patient Live-in plan.",
      },
    ],
    faqs: [
      {
        question: "How do caregivers help prevent bedsores?",
        answer:
          "Our trained attendants follow strict 2-hour repositioning schedules, keep skin clean and dry, and monitor pressure points daily.",
      },
      {
        question: "Can they assist with catheter or diaper care?",
        answer:
          "Yes, caregivers are experienced in hygienic diaper changes, bed-pan assistance, and coordinating with nurses for catheter care.",
      },
      {
        question: "Can I combine a nurse and a bedside attendant?",
        answer:
          "Yes, we offer combined home-nursing visits alongside full-time bedside caretakers when clinical procedures are needed.",
      },
      {
        question: "How soon can care start in Guwahati?",
        answer:
          "In most Guwahati neighborhoods, we arrange verified caregivers within 24 to 48 hours.",
      },
    ],
  },

  "mother-baby-care": {
    slug: "mother-baby-care",
    name: "Mother & Baby Care",
    heroTitle: "Mother & Baby",
    heroAccent: "Care at Home",
    heroSubtitle:
      "Gentle, experienced postpartum and newborn care to help new mothers rest, recover, and bond comfortably.",
    heroImage: "/images/service-mother-baby.jpg",
    supportImage: "/images/service-mother-baby.jpg",
    seoTitle: "Mother & Baby Care in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Trusted postnatal mother and newborn baby care services at home in Guwahati. Bathing, massage, feeding support, and recovery care.",
    features: [
      "Newborn Hygiene & Bath",
      "Postpartum Recovery",
      "Mother & Baby Massage",
      "Feeding Routine Support",
    ],
    includedTitle: "Complete Mother & Baby Support",
    includedSubtitle:
      "Warm, reliable support for both mother and newborn during the crucial first weeks at home.",
    includedItems: [
      "Gentle newborn bathing, swaddling, and umbilical care",
      "Traditional baby and mother massage (on request)",
      "Support with feeding routines, burping, and sleep cycles",
      "Post-delivery rest support and light meal preparation",
      "Laundry and hygiene upkeep for baby clothes and essentials",
    ],
    plans: [
      {
        title: "Morning Visit",
        description: "Baby bath, massage & short morning help.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Mother & Baby Morning Visit plan.",
      },
      {
        title: "Full Day Care",
        description: "All-day newborn and mother assistance.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Mother & Baby Full Day plan.",
      },
      {
        title: "Live-in Care",
        description: "24/7 postpartum & newborn support.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Mother & Baby Live-in plan.",
      },
    ],
    faqs: [
      {
        question: "Are caregivers experienced with newborns?",
        answer:
          "Yes, all mother and baby caregivers have prior newborn handling experience and undergo verification and hygiene checks.",
      },
      {
        question: "Do you provide support after a C-section?",
        answer:
          "Yes, our caregivers help with gentle mobility, baby handling, and rest routines so the mother recovers smoothly.",
      },
      {
        question: "Can we book for 1 or 2 months?",
        answer:
          "Yes, monthly and flexible multi-week packages are available to suit your family's schedule.",
      },
      {
        question: "Will the caregiver help with baby laundry?",
        answer:
          "Yes, keeping baby clothes, bedding, and bottles clean is included in full-day and live-in plans.",
      },
    ],
  },

  babysitting: {
    slug: "babysitting",
    name: "Babysitting",
    heroTitle: "Trusted",
    heroAccent: "Babysitting",
    heroSubtitle:
      "Safe, attentive, and joyful child care at home so working parents can have complete peace of mind.",
    heroImage: "/images/service-babysitting.jpg",
    supportImage: "/images/service-babysitting.jpg",
    seoTitle: "Babysitting Services in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Verified and caring babysitters and nannies at home in Guwahati for infants, toddlers, and young children.",
    features: [
      "Verified Nannies",
      "Feeding & Meal Help",
      "Play & Learning Time",
      "Safe Home Supervision",
    ],
    includedTitle: "Complete Child Care Support",
    includedSubtitle:
      "Warm, screen-free engagement and dependable supervision matched to your child's age and routine.",
    includedItems: [
      "Age-appropriate play, storytelling, and activity time",
      "Preparing and assisting with meals, snacks, and hydration",
      "Nap-time routines, bathing, and basic hygiene care",
      "Keeping the child's play area tidy and safe",
      "Regular WhatsApp updates for working parents",
    ],
    plans: [
      {
        title: "Part-Time",
        description: "A few hours daily or after school.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Part-Time Babysitting plan.",
      },
      {
        title: "Full Day Care",
        description: "Dependable daytime nanny support.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Full Day Babysitting plan.",
      },
      {
        title: "Live-in Nanny",
        description: "Dedicated round-the-clock child care.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Live-in Nanny plan.",
      },
    ],
    faqs: [
      {
        question: "How are babysitters screened?",
        answer:
          "Every babysitter completes government ID verification, address checks, reference checks, and an in-person interview.",
      },
      {
        question: "What ages do you care for?",
        answer:
          "We provide experienced nannies for infants, toddlers, and school-going children.",
      },
      {
        question: "Can I meet the babysitter before starting?",
        answer:
          "Yes, we arrange a quick introduction call or meeting so your family feels completely comfortable.",
      },
      {
        question: "Is replacement available if the nanny takes leave?",
        answer:
          "Yes, we provide prompt backup/replacement support when needed.",
      },
    ],
  },

  "domestic-help": {
    slug: "domestic-help",
    name: "Domestic Help",
    heroTitle: "Reliable",
    heroAccent: "Domestic Help",
    heroSubtitle:
      "Trained and verified household helpers for clean homes, everyday chores, and stress-free living.",
    heroImage: "/images/service-domestic.jpg",
    supportImage: "/images/service-domestic.jpg",
    seoTitle: "Domestic Help in Guwahati | Ibhanan Home Care Service",
    seoDescription:
      "Verified and dependable domestic helpers, housekeepers, and cooks at home in Guwahati, Assam.",
    features: [
      "Daily Cleaning",
      "Kitchen & Meal Prep",
      "Laundry & Ironing",
      "Verified Staff",
    ],
    includedTitle: "Complete Household Support",
    includedSubtitle:
      "Dependable everyday assistance tailored to your home routine, schedule, and household size.",
    includedItems: [
      "Sweeping, mopping, dusting, and room upkeep",
      "Dishwashing, kitchen cleaning, and basic meal prep",
      "Laundry, folding, and bed-making",
      "Errand support and senior-friendly household tidying",
      "Background-verified staff with local team support",
    ],
    plans: [
      {
        title: "Part-Time",
        description: "Morning or evening chore slots.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Part-Time Domestic Help plan.",
      },
      {
        title: "Full Day Help",
        description: "Complete daytime housekeeping.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Full Day Domestic Help plan.",
      },
      {
        title: "Live-in Help",
        description: "Dedicated stay-at-home helper.",
        message:
          "Hi Ibhanan Home Care Service, I would like details for the Live-in Domestic Help plan.",
      },
    ],
    faqs: [
      {
        question: "Are domestic helpers background verified?",
        answer:
          "Yes, every helper is ID-verified, address-checked, and reference-screened before placement.",
      },
      {
        question: "Can I hire a helper for cooking as well?",
        answer:
          "Yes, we can match you with a helper skilled in home-style cooking and kitchen management.",
      },
      {
        question: "What if the helper is not a good fit?",
        answer:
          "Let our Guwahati team know and we will arrange a replacement smoothly.",
      },
      {
        question: "Do you offer monthly plans?",
        answer:
          "Yes, we offer flexible monthly arrangements for part-time, full-day, and live-in helpers.",
      },
    ],
  },
};
