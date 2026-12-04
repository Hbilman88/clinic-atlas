"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Activity, FileCheck2, ScanLine, ShieldCheck } from "lucide-react";
import type { ClinicProfile } from "@/config/clinics";
import { getPillars, type Dictionary, type Locale } from "@/config/i18n";

export interface PrecisionChapterProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
}

export function PrecisionChapter({
  clinic,
  locale,
  t,
}: PrecisionChapterProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const isDental = clinic.category === "dental";
  const pillars = getPillars(locale, clinic.category).slice(0, 3);

  const pillarIcons = [
    isDental ? ScanLine : Activity,
    ShieldCheck,
    FileCheck2,
  ];

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      gsap.registerPlugin(ScrollTrigger, useGSAP);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".precision-card", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="precision"
      className="bg-[#071A18] text-[#F3F6F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#94B2AC]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: clinic.accentColor }}
              />
              <span>{t.standardsSection.eyebrow}</span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F6F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              {t.standardsSection.title}
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#94B2AC]">
            {t.standardsSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? ShieldCheck;
            return (
              <article
                key={pillar.title}
                className="precision-card flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.03] p-7 sm:p-8 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <div className="space-y-5">
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04]"
                    aria-hidden="true"
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: clinic.accentColor }}
                    />
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F3F6F5]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#94B2AC] sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {clinic.rating !== null && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="inline-flex items-center gap-1.5 text-[#F3F6F5]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 text-amber-400 shrink-0"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span dir="ltr" className="font-semibold tabular-nums">
                  {clinic.rating.toFixed(1)}
                </span>
              </div>

              {clinic.reviewCount !== null && (
                <span className="tabular-nums text-[#F3F6F5] font-medium">
                  ({clinic.reviewCount})
                </span>
              )}

              <span className="text-[#94B2AC]">
                {t.hero.verifiedReviewsSuffix}
              </span>
            </div>

            <span className="text-xs sm:text-sm font-medium text-[#94B2AC]">
              {t.hero.approvedCenterBadge}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
