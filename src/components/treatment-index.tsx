"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ClinicProfile, TreatmentItem } from "@/config/clinics";
import type { Locale, Dictionary } from "@/config/i18n";

interface TreatmentIndexProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  onSelectTreatment: (treatmentId: string) => void;
}

function getTreatmentVisual(
  clinic: ClinicProfile,
  treatment: TreatmentItem,
  index: number
): string {
  if (clinic.category === "physio") {
    return index % 2 === 0
      ? "/media/treatment-physio-manual.jpg"
      : "/media/physio-hero.jpg";
  }
  if (treatment.id === "orthodontie") {
    return "/media/treatment-aligners.jpg";
  }
  if (treatment.id === "implantologie") {
    return "/media/pillar-3d-scan.jpg";
  }
  if (treatment.id === "pedodontie") {
    return "/media/pillar-lounge.jpg";
  }
  if (treatment.id === "urgences") {
    return "/media/pillar-sterilization.jpg";
  }
  return "/media/dental-hero.jpg";
}

export function TreatmentIndex({
  clinic,
  locale,
  t,
  onSelectTreatment,
}: TreatmentIndexProps) {
  const isRtl = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeTreatment = clinic.treatments[activeIndex] ?? clinic.treatments[0];
  const activeVisual = getTreatmentVisual(clinic, activeTreatment, activeIndex);

  const handleBookTreatment = (treatmentId: string) => {
    onSelectTreatment(treatmentId);
    const el = document.getElementById("rdv");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="soins"
      className="border-t border-[#E2DDD5] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="reveal-up mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E2DDD5] pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#57606F]">
              {t.treatmentsSection.eyebrow}
            </span>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em] text-[#141E30] ${
                isRtl
                  ? "font-[var(--font-arabic-serif)] font-bold"
                  : "font-serif font-normal"
              }`}
            >
              {clinic.category === "dental"
                ? t.treatmentsSection.titleDental
                : t.treatmentsSection.titlePhysio}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#57606F]">
            {clinic.category === "dental"
              ? t.treatmentsSection.subtitleDental
              : t.treatmentsSection.subtitlePhysio}
          </p>
        </div>

        {/* Desktop 12-col Editorial Split */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
          {/* Columns 1-7: Numbered Architectural Rows */}
          <div className="lg:col-span-7 divide-y divide-[#E2DDD5] border-y border-[#E2DDD5]">
            {clinic.treatments.map((item, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");
              const title = isRtl ? item.titleAr : item.titleFr;
              const tag = isRtl ? item.tagAr : item.tagFr;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full text-start py-6 px-4 transition-colors duration-200 flex items-center justify-between gap-6 ${
                    isActive ? "bg-[#F6F4F2]" : "hover:bg-[#F6F4F2]/60"
                  }`}
                >
                  <div className="flex items-baseline gap-6 min-w-0">
                    <span
                      className="font-mono text-xs tracking-widest shrink-0 transition-colors"
                      style={{
                        color: isActive ? clinic.accentColor : "#57606F",
                      }}
                    >
                      .{num}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-xl xl:text-2xl tracking-tight text-[#141E30] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                          isRtl
                            ? "font-[var(--font-arabic-serif)] font-bold"
                            : "font-serif"
                        }`}
                      >
                        {title}
                      </h3>
                      <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-[#57606F]">
                        {tag}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-5 w-5 shrink-0 transition-all duration-200 rtl:rotate-180 ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : "opacity-30 -translate-x-2 rtl:translate-x-2 group-hover:opacity-80 group-hover:translate-x-0"
                    }`}
                    style={{ color: isActive ? clinic.accentColor : "#141E30" }}
                  />
                </button>
              );
            })}
          </div>

          {/* Columns 8-12: Sticky Live Treatment Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-[#E2DDD5] bg-[#F6F4F2]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                <Image
                  src={activeVisual}
                  alt={isRtl ? activeTreatment.titleAr : activeTreatment.titleFr}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#57606F]">
                  <span>.{String(activeIndex + 1).padStart(2, "0")}</span>
                  <span style={{ color: clinic.accentColor }}>
                    {isRtl ? activeTreatment.tagAr : activeTreatment.tagFr}
                  </span>
                </div>

                <h3
                  className={`text-2xl text-[#141E30] ${
                    isRtl
                      ? "font-[var(--font-arabic-serif)] font-bold"
                      : "font-serif"
                  }`}
                >
                  {isRtl ? activeTreatment.titleAr : activeTreatment.titleFr}
                </h3>

                <p className="text-sm leading-relaxed text-[#57606F]">
                  {isRtl
                    ? activeTreatment.descriptionAr
                    : activeTreatment.descriptionFr}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleBookTreatment(activeTreatment.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-95"
                    style={{ backgroundColor: clinic.accentColor }}
                  >
                    <span>
                      {isRtl
                        ? "طلب موعد أو استشارة"
                        : "Demander un tarif / RDV"}
                    </span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile (< 1024px) Expandable Architectural Rows */}
        <div className="lg:hidden divide-y divide-[#E2DDD5] border-y border-[#E2DDD5]">
          {clinic.treatments.map((item, idx) => {
            const isOpen = mobileOpenIndex === idx;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-start"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className="font-mono text-xs shrink-0"
                      style={{ color: clinic.accentColor }}
                    >
                      .{num}
                    </span>
                    <span
                      className={`text-lg text-[#141E30] ${
                        isRtl
                          ? "font-[var(--font-arabic-serif)] font-bold"
                          : "font-serif"
                      }`}
                    >
                      {isRtl ? item.titleAr : item.titleFr}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#57606F] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-3 pl-8 rtl:pl-0 rtl:pr-8">
                    <p className="text-sm leading-relaxed text-[#57606F]">
                      {isRtl ? item.descriptionAr : item.descriptionFr}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleBookTreatment(item.id)}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white"
                      style={{ backgroundColor: clinic.accentColor }}
                    >
                      <span>
                        {isRtl
                          ? "طلب موعد أو استشارة"
                          : "Demander un tarif / RDV"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
