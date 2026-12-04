"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import type { ClinicProfile } from "@/config/clinics";
import { DICTIONARIES, type Locale } from "@/config/i18n";
import { SmoothScrollProvider } from "./smooth-scroll-provider";
import { FloatingNav } from "./floating-nav";
import { SpatialHero } from "./spatial-hero";
import { CareTriage } from "./care-triage";
import { PatientJourney } from "./patient-journey";
import { PrecisionChapter } from "./precision-chapter";
import { ConciergeBooking } from "./concierge-booking";

interface ClinicLandingProps {
  clinic: ClinicProfile;
}

export function ClinicLanding({ clinic }: ClinicLandingProps) {
  const [locale, setLocale] = useState<Locale>("fr");
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    clinic.treatments[0]?.id ?? ""
  );

  const t = DICTIONARIES[locale];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === "ar" ? "rtl" : "ltr";
    html.style.setProperty("--clinic-accent", clinic.accentColor);
  }, [locale, clinic.accentColor]);

  return (
    <SmoothScrollProvider>
      <div
        className="min-h-screen bg-[#F7F8FA] text-[#0B131E]"
        style={
          {
            "--clinic-accent": clinic.accentColor,
          } as CSSProperties
        }
      >
        <FloatingNav
          clinic={clinic}
          locale={locale}
          t={t}
          onToggleLocale={setLocale}
        />

        <main>
          <SpatialHero clinic={clinic} locale={locale} t={t} />
          <CareTriage
            clinic={clinic}
            locale={locale}
            t={t}
            selectedTreatmentId={selectedTreatmentId}
            onSelectTreatment={setSelectedTreatmentId}
          />
          <PatientJourney clinic={clinic} locale={locale} t={t} />
          <PrecisionChapter clinic={clinic} locale={locale} t={t} />
          <ConciergeBooking
            clinic={clinic}
            locale={locale}
            t={t}
            selectedTreatmentId={selectedTreatmentId}
            onSelectTreatment={setSelectedTreatmentId}
          />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
