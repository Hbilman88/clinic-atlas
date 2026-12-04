"use client";

import React from "react";
import Image from "next/image";
import type { ClinicProfile } from "@/config/clinics";
import type { Locale, Dictionary } from "@/config/i18n";

interface StandardsTriptychProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
}

const PILLAR_IMAGES = [
  "/media/pillar-3d-scan.jpg",
  "/media/pillar-sterilization.jpg",
  "/media/pillar-lounge.jpg",
];

export function StandardsTriptych({
  clinic,
  locale,
  t,
}: StandardsTriptychProps) {
  const isRtl = locale === "ar";
  const rawPillars =
    clinic.category === "dental"
      ? t.standardsSection.pillarsDental
      : t.standardsSection.pillarsPhysio;
  const pillars = rawPillars.slice(0, 3).map((p, i) => ({
    num: String(i + 1).padStart(2, "0"),
    title: p.title,
    desc: p.description,
    image: PILLAR_IMAGES[i] ?? PILLAR_IMAGES[0],
  }));

  return (
    <section
      id="apropos"
      className="border-t border-[#E2DDD5] bg-[#F6F4F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="reveal-up mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#57606F]">
              {t.standardsSection.eyebrow}
            </span>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em] text-[#141E30] ${
                isRtl
                  ? "font-[var(--font-arabic-serif)] font-bold"
                  : "font-serif font-normal"
              }`}
            >
              {t.standardsSection.title}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#57606F]">
            {t.standardsSection.subtitle}
          </p>
        </div>

        {/* 3-Column Macro Editorial Triptych */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar) => (
            <article
              key={pillar.num}
              className="reveal-up group overflow-hidden rounded-2xl border border-[#E2DDD5] bg-white"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE6]">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 space-y-2.5 border-t border-[#E2DDD5]">
                <span
                  className="font-mono text-xs tracking-widest"
                  style={{ color: clinic.accentColor }}
                >
                  {pillar.num}
                </span>
                <h3
                  className={`text-xl text-[#141E30] ${
                    isRtl
                      ? "font-[var(--font-arabic-serif)] font-bold"
                      : "font-serif"
                  }`}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57606F]">
                  {pillar.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
