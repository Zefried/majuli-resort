export const SITE_CONFIG = {
  brandName: "Ibhanan",
  brandTagline: "HOME CARE SERVICE",
  fullName: "Ibhanan Home Care Service",
  city: "Guwahati, Assam",
  phoneDisplay: "+91 84860 29239",
  whatsappNumber: "918486029239",
  assistantChatUrl: "https://apexocta.in/nursing-care/ibhanan-home-care",
  email: "contact@ibhananhomecare.com",
  year: 2026,
};

export const SOCIAL_LINKS = {
  whatsapp: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
  facebook: "https://www.facebook.com/share/19caE4GmkN/",
  instagram: "https://www.instagram.com/ibhananhomecare?gwpx=Nnc4ZDAzaHN2NjMy",
  youtube: "https://youtube.com/@ibhananhomecare",
};

export const SERVICES_LIST = [
  { name: "Elderly Care", href: "/services/elder-care" },
  { name: "Home Nursing", href: "/services/home-nursing" },
  { name: "Patient Care", href: "/services/patient-care" },
  { name: "Bedridden Patient Care", href: "/services/bedridden-patient-care" },
  { name: "Baby Care", href: "/services/mother-baby-care" },
  { name: "Domestic Help & Housekeeping", href: "/services/domestic-help" },
];

export const createWhatsAppUrl = (message: string) =>
  `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
