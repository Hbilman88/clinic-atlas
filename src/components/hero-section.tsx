"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Pause, Phone, Play, Star } from "lucide-react";
import type { ClinicProfile } from "@/config/clinics";
import type { Locale, Dictionary } from "@/config/i18n";

interface HeroSectionProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
}

export function HeroSection({ clinic, locale, t }: HeroSectionProps) {
  const isRtl = locale === "ar";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const doctorName = isRtl ? clinic.doctorNameAr : clinic.doctorName;
  const clinicName = isRtl ? clinic.nameAr : clinic.name;
  const specialty = isRtl ? clinic.specialtyAr : clinic.specialtyFr;
  const tagline = isRtl ? clinic.taglineAr : clinic.taglineFr;
  const neighborhood = isRtl ? clinic.neighborhoodAr : clinic.neighborhood;
  const city = isRtl ? clinic.cityAr : clinic.city;

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 7 columns: Editorial typography & conversion */}
        <div className="lg:col-span-7 space-y-7">
          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#D5CFC5] bg-white px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#141E30]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: clinic.accentColor }}
              />
              {specialty}
            </span>

            {clinic.rating !== null && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD5] bg-[#EFECE6]/70 px-3 py-1 text-xs font-mono text-[#141E30]">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span>{clinic.rating.toFixed(1)}</span>
                {clinic.reviewCount !== null && (
                  <span className="text-[#57606F]">
                    • {clinic.reviewCount} {t.hero.verifiedReviewsSuffix}
                  </span>
                )}
              </span>
            )}
          </div>

          <h1
            className={`hero-stagger text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.02em] text-[#141E30] ${
              isRtl
                ? "font-[var(--font-arabic-serif)] font-bold leading-[1.22]"
                : "font-serif font-normal"
            }`}
          >
            {doctorName}
            <span
              className={`block mt-1.5 text-2xl sm:text-3xl lg:text-[2.25rem] text-[#57606F] ${
                isRtl ? "font-normal" : "italic"
              }`}
            >
              {clinicName}
            </span>
          </h1>

          <p className="hero-stagger max-w-xl text-base sm:text-lg leading-relaxed text-[#57606F]">
            {tagline}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#rdv"
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:opacity-95 active:scale-[0.98]"
              style={{ backgroundColor: clinic.accentColor }}
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4 rtl:rotate-180" />
            </a>

            <a
              href={`tel:${clinic.whatsappIntl.replace(/^212/, "+212")}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D5CFC5] bg-white px-5 py-3.5 text-sm font-medium text-[#141E30] transition-colors hover:bg-[#EFECE6]"
            >
              <Phone className="h-4 w-4" style={{ color: clinic.accentColor }} />
              <span>{t.hero.secondaryCall}</span>
            </a>
          </div>

          <div className="hero-stagger pt-4 border-t border-[#E2DDD5] flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-mono text-[#57606F]">
            <span>
              {neighborhood}, {city}
            </span>
            <span dir="ltr">{clinic.phoneDisplay}</span>
            <span>{isRtl ? clinic.hoursAr : clinic.hoursFr}</span>
          </div>
        </div>

        {/* Right 5 columns: Architectural cinema-framed looping reel */}
        <div className="lg:col-span-5 hero-media">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2DDD5] bg-[#EFECE6] shadow-[0_24px_60px_-24px_rgba(20,30,48,0.18)]">
            <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.3] w-full overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                poster={clinic.heroImage}
                className="h-full w-full object-cover"
                aria-label={isRtl ? clinic.heroImageAltAr : clinic.heroImageAltFr}
              >
                <source src={clinic.heroVideo} type="video/mp4" />
              </video>
            </div>

            {/* Clean architectural caption bar below media (zero text overlapping video) */}
            <div className="flex items-center justify-between border-t border-[#E2DDD5] bg-white/95 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-[#57606F] font-mono">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: clinic.accentColor }}
                />
                <span>
                  {isRtl ? clinic.cityAr : clinic.city} •{" "}
                  {clinic.category === "dental"
                    ? isRtl
                      ? "طب الأسنان الرقمي"
                      : "ARCHITECTURE CLINIQUE"
                    : isRtl
                    ? "إعادة التأهيل الحركي"
                    : "STUDIO DE RÉÉDUCATION"}
                </span>
              </div>

              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E2DDD5] text-[#141E30] hover:bg-[#EFECE6] transition-colors"
              >
                {isPlaying ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
