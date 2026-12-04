"use client";

import React from "react";
import { Phone } from "lucide-react";
import type { ClinicProfile } from "@/config/clinics";
import type { Locale, Dictionary } from "@/config/i18n";

interface EditorialNavProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  onToggleLocale: (next: Locale) => void;
}

export function EditorialNav({
  clinic,
  locale,
  t,
  onToggleLocale,
}: EditorialNavProps) {
  const isRtl = locale === "ar";
  const neighborhood = isRtl ? clinic.neighborhoodAr : clinic.neighborhood;
  const city = isRtl ? clinic.cityAr : clinic.city;
  const clinicName = isRtl ? clinic.nameAr : clinic.name;
  const initials = clinic.name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F4F2]/90 backdrop-blur-md border-b border-[#E2DDD5]">
      {/* Slim editorial top bar */}
      <div className="border-b border-[#E2DDD5]/70 bg-[#EFECE6]/60">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-8 py-1.5 text-[11px] sm:text-xs text-[#57606F]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full shrink-0"
              style={{ backgroundColor: clinic.accentColor }}
            />
            <span className="truncate font-mono tracking-wide">
              {neighborhood}, {city}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${clinic.whatsappIntl.replace(/^212/, "+212")}`}
              dir="ltr"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[#141E30] hover:opacity-70 transition-opacity"
            >
              <Phone className="h-3 w-3" style={{ color: clinic.accentColor }} />
              <span>{clinic.phoneDisplay}</span>
            </a>

            <div
              className="inline-flex items-center rounded-full border border-[#D5CFC5] bg-white/80 p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLocale("fr")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                  locale === "fr"
                    ? "bg-[#141E30] text-white"
                    : "text-[#57606F] hover:text-[#141E30]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLocale("ar")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                  locale === "ar"
                    ? "bg-[#141E30] text-white"
                    : "text-[#57606F] hover:text-[#141E30]"
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main architectural navbar */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-8 h-16">
        <a href="#top" className="flex items-center gap-3 min-w-0 group">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#141E30]/15 bg-white font-serif text-sm tracking-wider text-[#141E30] transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            {initials || "CM"}
          </div>
          <span
            className={`truncate text-sm sm:text-base font-medium tracking-tight text-[#141E30] ${
              isRtl ? "font-[var(--font-arabic-serif)]" : ""
            }`}
          >
            {clinicName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.12em] text-[#57606F]">
          <a href="#soins" className="hover:text-[#141E30] transition-colors">
            {t.nav.treatments}
          </a>
          <a href="#apropos" className="hover:text-[#141E30] transition-colors">
            {t.nav.standards}
          </a>
          <a href="#rdv" className="hover:text-[#141E30] transition-colors">
            {t.nav.booking}
          </a>
        </nav>

        <a
          href="#rdv"
          className="inline-flex items-center justify-center rounded-full px-4 sm:px-5 py-2 text-xs font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] shrink-0"
          style={{ backgroundColor: clinic.accentColor }}
        >
          {t.nav.ctaWhatsapp}
        </a>
      </div>
    </header>
  );
}
