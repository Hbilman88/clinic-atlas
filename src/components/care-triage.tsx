"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Clock, ShieldCheck, Sparkles } from "lucide-react";
import type {
  CareIntentId,
  ClinicProfile,
  TreatmentItem,
} from "@/config/clinics";
import type { Dictionary, Locale } from "@/config/i18n";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

const INTENT_ORDER: CareIntentId[] = [
  "all",
  "urgent",
  "prevention",
  "aesthetic",
];

function getTreatmentImage(
  clinic: ClinicProfile,
  treatment: TreatmentItem,
  originalIndex: number
): string {
  if (clinic.category === "physio") {
    if (originalIndex === 2 || originalIndex === 5) {
      return "/media/pillar-lounge.jpg";
    }
    return originalIndex % 2 === 0
      ? "/media/treatment-physio-manual.jpg"
      : "/media/physio-hero.jpg";
  }

  switch (treatment.id) {
    case "orthodontie":
      return "/media/treatment-aligners.jpg";
    case "implantologie":
      return "/media/pillar-3d-scan.jpg";
    case "pedodontie":
      return "/media/pillar-lounge.jpg";
    case "urgences":
      return "/media/pillar-sterilization.jpg";
    default:
      return "/media/dental-hero.jpg";
  }
}

function getCardSpanClass(total: number, visibleIndex: number): string {
  if (total === 1) {
    return "lg:col-span-8";
  }
  if (total === 2) {
    return visibleIndex === 0 ? "lg:col-span-7" : "lg:col-span-5";
  }
  if (total === 3) {
    return "lg:col-span-4";
  }
  const rowIndex = Math.floor(visibleIndex / 2);
  const isFirstInRow = visibleIndex % 2 === 0;
  const flipRow = rowIndex % 2 === 1;
  const isWide = flipRow ? !isFirstInRow : isFirstInRow;
  return isWide ? "lg:col-span-7" : "lg:col-span-5";
}

export function CareTriage({
  clinic,
  locale,
  t,
  selectedTreatmentId,
  onSelectTreatment,
}: {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  selectedTreatmentId: string;
  onSelectTreatment: (id: string) => void;
}) {
  const [activeIntent, setActiveIntent] = useState<CareIntentId>("all");
  const { scrollTo } = useSmoothScroll();

  const isAr = locale === "ar";
  const isDental = clinic.category === "dental";

  const title = isDental
    ? t.triageSection.titleDental
    : t.triageSection.titlePhysio;
  const subtitle = isDental
    ? t.triageSection.subtitleDental
    : t.triageSection.subtitlePhysio;
  const intentLabels = isDental
    ? t.triageSection.intentsDental
    : t.triageSection.intentsPhysio;

  const indexedTreatments = clinic.treatments.map((item, originalIndex) => ({
    item,
    originalIndex,
  }));

  const filteredTreatments =
    activeIntent === "all"
      ? indexedTreatments
      : indexedTreatments.filter(({ item }) => item.intent === activeIntent);

  const handleSelect = (treatmentId: string) => {
    onSelectTreatment(treatmentId);
    scrollTo("#rdv");
  };

  return (
    <section
      id="soins"
      className="bg-[#FFFFFF] border-t border-[#E1E6EC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E6EC] bg-[#F7F8FA] px-3.5 py-1.5 text-xs font-medium text-[#4B5565]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: clinic.accentColor }}
              aria-hidden="true"
            />
            <span>{t.triageSection.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B131E] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            {title}
          </h2>

          <p className="text-base leading-relaxed text-[#4B5565] sm:text-lg">
            {subtitle}
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-2.5 sm:mt-10"
          role="group"
          aria-label={t.triageSection.eyebrow}
        >
          {INTENT_ORDER.map((intentId) => {
            const isActive = activeIntent === intentId;
            return (
              <button
                key={intentId}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIntent(intentId)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? "text-white shadow-sm"
                    : "border border-[#E1E6EC] bg-[#F7F8FA] text-[#0B131E] hover:bg-[#EEF1F4]"
                }`}
                style={
                  isActive
                    ? { backgroundColor: clinic.accentColor }
                    : undefined
                }
              >
                {intentLabels[intentId]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {filteredTreatments.map(({ item, originalIndex }, visibleIndex) => {
            const isSelected = selectedTreatmentId === item.id;
            const itemTitle = isAr ? item.titleAr : item.titleFr;
            const itemDescription = isAr
              ? item.descriptionAr
              : item.descriptionFr;
            const itemDuration = isAr ? item.durationAr : item.durationFr;
            const itemComfort = isAr
              ? item.comfortNoteAr
              : item.comfortNoteFr;
            const imageSrc = getTreatmentImage(clinic, item, originalIndex);
            const spanClass = getCardSpanClass(
              filteredTreatments.length,
              visibleIndex
            );
            const useSparkles = item.intent === "aesthetic";

            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-200 ${spanClass} ${
                  isSelected
                    ? "shadow-sm"
                    : "border-[#E1E6EC] bg-[#FFFFFF] hover:border-[#CBD5E1]"
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: clinic.accentColor,
                        backgroundColor: clinic.accentSoft,
                      }
                    : undefined
                }
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF1F4]">
                  <Image
                    src={imageSrc}
                    alt={itemTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0B131E] sm:text-2xl">
                        {itemTitle}
                      </h3>
                      {isSelected && (
                        <span
                          className="inline-flex shrink-0 items-center justify-center rounded-full p-1.5 text-white"
                          style={{ backgroundColor: clinic.accentColor }}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B5565] sm:text-[15px]">
                      {itemDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E6EC] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#0B131E]">
                        <Clock
                          className="h-3.5 w-3.5 shrink-0 text-[#4B5565]"
                          aria-hidden="true"
                        />
                        <span>{itemDuration}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E6EC] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#0B131E]">
                        {useSparkles ? (
                          <Sparkles
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: clinic.accentColor }}
                            aria-hidden="true"
                          />
                        ) : (
                          <ShieldCheck
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: clinic.accentColor }}
                            aria-hidden="true"
                          />
                        )}
                        <span>{itemComfort}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E6EC] pt-5">
                    <span className="text-xs font-medium text-[#4B5565]">
                      {t.triageSection.coverageBadge}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ backgroundColor: clinic.accentColor }}
                    >
                      {t.triageSection.selectCta}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
