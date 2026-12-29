import { SITE_CONFIG } from "../utils/whatsapp";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const BrandLogo = ({ size = "md", className = "" }: BrandLogoProps) => {
  const iconClass =
    size === "lg" ? "w-14 h-14" : size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const wordmarkClass =
    size === "lg"
      ? "text-[34px] leading-none"
      : size === "sm"
        ? "text-[22px] leading-none"
        : "text-[27px] leading-none";
  const taglineClass =
    size === "lg"
      ? "text-[11px] tracking-[0.14em]"
      : size === "sm"
        ? "text-[8px] tracking-[0.1em]"
        : "text-[9px] tracking-[0.12em]";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Emblem: house roof, sheltering leaves/hands, caregiver & senior heart mark */}
      <svg
        viewBox="0 0 64 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconClass} shrink-0`}
        aria-hidden="true"
      >
        {/* House roof */}
        <path
          d="M8 25L32 7L56 25"
          stroke="#1D5B26"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf accent on roof right */}
        <path
          d="M44 12C48 7 54 7 56 11C55 15 50 17 44 15.5V12Z"
          fill="#276E31"
        />
        {/* Small window cross */}
        <rect x="29" y="13.5" width="6" height="6" rx="0.8" fill="#C81E3F" />
        <path d="M32 13.5V19.5M29 16.5H35" stroke="#FFFFFF" strokeWidth="1.2" />

        {/* Left cradling hand / leaf */}
        <path
          d="M11 32C11 45 20 53 32 54C26 48 20 42 15 33C13.8 31 11 30.8 11 32Z"
          fill="#1D5B26"
        />
        {/* Right cradling hand / leaf */}
        <path
          d="M53 32C53 45 44 53 32 54C38 48 44 42 49 33C50.2 31 53 30.8 53 32Z"
          fill="#276E31"
        />

        {/* Warm heart/figure left (crimson) */}
        <circle cx="26" cy="27" r="3.6" fill="#C81E3F" />
        <path
          d="M19 37C20.2 31.5 24.5 30 28 32C30.8 33.7 32 37.5 32 42.5C25.5 41.8 20.5 39.8 19 37Z"
          fill="#C81E3F"
        />
        {/* Caregiver figure right (green) */}
        <circle cx="38.5" cy="28" r="3.4" fill="#1D5B26" />
        <path
          d="M45 37.5C43.8 32.5 39.8 31.2 36.2 33.2C33.5 34.7 32.5 38.2 32.5 43C38.6 42.2 43.4 40.3 45 37.5Z"
          fill="#1D5B26"
        />
        {/* Inner red hand accent */}
        <path
          d="M15 38.5C18 46.5 24.5 51.2 32 52.2C27.5 48.2 22.8 44.2 19 38.2L15 38.5Z"
          fill="#C81E3F"
          opacity="0.9"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`relative font-serif font-semibold tracking-tight text-[#1D5B26] ${wordmarkClass}`}
        >
          Ibhanan
          {/* Subtle red heart dot hugging the final 'n' */}
          <svg
            viewBox="0 0 16 14"
            fill="#C81E3F"
            className="w-2.5 h-2.5 absolute -top-0.5 right-1"
            aria-hidden="true"
          >
            <path d="M8 13.2L6.8 12.1C2.7 8.4 0 5.9 0 3.2C0 1.4 1.4 0 3.2 0C4.2 0 5.2 0.5 5.9 1.3L8 3.6L10.1 1.3C10.8 0.5 11.8 0 12.8 0C14.6 0 16 1.4 16 3.2C16 5.9 13.3 8.4 9.2 12.1L8 13.2Z" />
          </svg>
        </span>
        <span
          className={`mt-1 font-sans font-bold uppercase text-[#C81E3F] ${taglineClass}`}
        >
          {SITE_CONFIG.brandTagline}
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;
