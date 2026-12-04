"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ClinicProfile } from "@/config/clinics";
import { DICTIONARIES, type Locale } from "@/config/i18n";
import { EditorialNav } from "./editorial-nav";
import { HeroSection } from "./hero-section";
import { TreatmentIndex } from "./treatment-index";
import { StandardsTriptych } from "./standards-triptych";
import { BookingConcierge } from "./booking-concierge";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ClinicLandingProps {
  clinic: ClinicProfile;
}

export function ClinicLanding({ clinic }: ClinicLandingProps) {
  const [locale, setLocale] = useState<Locale>("fr");
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    clinic.treatments[0]?.id ?? ""
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const t = DICTIONARIES[locale];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === "ar" ? "rtl" : "ltr";
    html.style.setProperty("--clinic-accent", clinic.accentColor);
  }, [locale, clinic.accentColor]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(".hero-media", {
          y: 28,
          opacity: 0,
          duration: 0.95,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#F6F4F2] text-[#141E30]"
      style={
        {
          "--clinic-accent": clinic.accentColor,
        } as React.CSSProperties
      }
    >
      <EditorialNav
        clinic={clinic}
        locale={locale}
        t={t}
        onToggleLocale={setLocale}
      />

      <main>
        <HeroSection clinic={clinic} locale={locale} t={t} />
        <TreatmentIndex
          clinic={clinic}
          locale={locale}
          t={t}
          onSelectTreatment={setSelectedTreatmentId}
        />
        <StandardsTriptych clinic={clinic} locale={locale} t={t} />
        <BookingConcierge
          clinic={clinic}
          locale={locale}
          t={t}
          selectedTreatmentId={selectedTreatmentId}
          onSelectTreatment={setSelectedTreatmentId}
        />
      </main>
    </div>
  );
}
