export const SITE_CONFIG = {
  brandName: "Ibhanan",
  brandTagline: "HOME CARE SERVICE",
  fullName: "Ibhanan Home Care Service",
  city: "Guwahati, Assam",
  phoneDisplay: "+91 91270 12345",
  whatsappNumber: "919127012345",
  assistantChatUrl: "https://apexocta.in/nursing-care/ibhanan-home-care",
  email: "care@ibhanan.in",
  year: 2026,
};

export const SERVICES_LIST = [
  { name: "Elder Care", href: "/services/elder-care" },
  { name: "Home Nursing", href: "/services/home-nursing" },
  { name: "Patient Care", href: "/services/patient-care" },
  { name: "Mother & Baby Care", href: "/services/mother-baby-care" },
  { name: "Babysitting", href: "/services/babysitting" },
  { name: "Domestic Help", href: "/services/domestic-help" },
];

export const createWhatsAppUrl = (message: string) =>
  `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
