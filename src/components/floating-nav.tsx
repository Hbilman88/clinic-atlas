"use client";

import type { ClinicProfile } from "@/config/clinics";
import type { Dictionary, Locale } from "@/config/i18n";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

export interface FloatingNavProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  onToggleLocale: (next: Locale) => void;
}

function getClinicMonogram(clinic: ClinicProfile, isAr: boolean): string {
  if (isAr) {
    const words = clinic.nameAr.trim().split(/\s+/);
    const last = words[words.length - 1];
    return last ? last.charAt(0) : clinic.nameAr.trim().charAt(0);
  }
  const significant = clinic.name
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 2 && !/^dr\.?$/i.test(word));
  if (significant.length >= 2) {
    return `${significant[0][0]}${significant[significant.length - 1][0]}`.toUpperCase();
  }
  return clinic.name.trim().slice(0, 2).toUpperCase();
}

export function FloatingNav({
  clinic,
  locale,
  t,
  onToggleLocale,
}: FloatingNavProps) {
  const { scrollTo } = useSmoothScroll();
  const isAr = locale === "ar";
  const clinicName = isAr ? clinic.nameAr : clinic.name;
  const monogram = getClinicMonogram(clinic, isAr);

  const navLinks = [
    { href: "#soins", label: t.nav.treatments },
    {
      href: "#parcours",
      label: isAr ? "مسار الرعاية" : "Parcours",
    },
    { href: "#precision", label: t.nav.standards },
    { href: "#rdv", label: t.nav.booking },
  ];

  return (
    <header className="sticky top-3 sm:top-4 z-40 mx-auto w-full max-w-[1440px] px-4 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Clinic monogram + name + live status pill */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-white/90 border border-[#E1E6EC] shadow-sm backdrop-blur-md ps-1.5 pe-3 sm:pe-3.5 py-1.5 min-w-0">
          <button
            type="button"
            onClick={() => scrollTo("#top")}
            className="flex items-center gap-2.5 min-w-0 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E] rounded-full"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: clinic.accentColor }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white shadow-xs"
            >
              {monogram}
            </span>
            <span className="truncate max-w-[115px] sm:max-w-[190px] xl:max-w-none text-sm font-semibold text-[#0B131E] tracking-[-0.01em]">
              {clinicName}
            </span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#EEF1F4] px-2.5 py-1 text-xs font-medium text-[#4B5565] whitespace-nowrap">
            <span
              aria-hidden="true"
              style={{ backgroundColor: clinic.accentColor }}
              className="h-2 w-2 rounded-full shrink-0"
            />
            <span>{t.statusOpenLabel}</span>
          </span>
        </div>

        {/* Center (lg+): Floema-inspired linked floating pill cluster */}
        <nav
          aria-label={isAr ? "التنقل الرئيسي" : "Navigation principale"}
          className="hidden lg:flex pointer-events-auto items-center gap-1 rounded-full bg-white/90 border border-[#E1E6EC] shadow-sm backdrop-blur-md px-2 py-1.5"
        >
          {navLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollTo(item.href)}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#4B5565] transition-colors hover:bg-[#EEF1F4] hover:text-[#0B131E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E] whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: FR | العربية segmented toggle + primary pill CTA */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/90 border border-[#E1E6EC] shadow-sm backdrop-blur-md p-1.5 shrink-0">
          <div
            role="group"
            aria-label={isAr ? "اختيار اللغة" : "Sélection de la langue"}
            className="flex items-center rounded-full bg-[#EEF1F4] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLocale("fr")}
              aria-pressed={locale === "fr"}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                locale === "fr"
                  ? "bg-white text-[#0B131E] shadow-xs"
                  : "text-[#4B5565] hover:text-[#0B131E]"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale("ar")}
              aria-pressed={locale === "ar"}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                locale === "ar"
                  ? "bg-white text-[#0B131E] shadow-xs"
                  : "text-[#4B5565] hover:text-[#0B131E]"
              }`}
            >
              العربية
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#rdv")}
            style={{ backgroundColor: clinic.accentColor }}
            className="rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-[13px] font-semibold text-white shadow-xs transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E] whitespace-nowrap"
          >
            {t.nav.ctaWhatsapp}
          </button>
        </div>
      </div>
    </header>
  );
}
