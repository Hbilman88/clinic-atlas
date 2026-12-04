"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ClinicProfile } from "@/config/clinics";
import type { Dictionary, Locale } from "@/config/i18n";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

export interface SpatialHeroProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
}

export function SpatialHero({ clinic, locale, t }: SpatialHeroProps) {
  const { scrollTo } = useSmoothScroll();
  const rootRef = useRef<HTMLElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setDockVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAr = locale === "ar";
  const specialty = isAr ? clinic.specialtyAr : clinic.specialtyFr;
  const neighborhood = isAr ? clinic.neighborhoodAr : clinic.neighborhood;
  const city = isAr ? clinic.cityAr : clinic.city;
  const doctorName = isAr ? clinic.doctorNameAr : clinic.doctorName;
  const clinicName = isAr ? clinic.nameAr : clinic.name;
  const tagline = isAr ? clinic.taglineAr : clinic.taglineFr;
  const videoAlt = isAr ? clinic.heroImageAltAr : clinic.heroImageAltFr;
  const telHref = `tel:${clinic.phoneDisplay.replace(/[^+\d]/g, "")}`;

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-enter", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        if (portalRef.current) {
          gsap.fromTo(
            portalRef.current,
            { scale: 0.94, borderRadius: "28px" },
            {
              scale: 1,
              borderRadius: "16px",
              ease: "none",
              scrollTrigger: {
                trigger: portalRef.current,
                start: "top 85%",
                end: "center 35%",
                scrub: true,
              },
            }
          );
        }
      });

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  const handleToggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section id="top" ref={rootRef} className="relative overflow-x-clip">
      {/* Top spatial header */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12">
        {/* Specialty + neighborhood pill + conditional verified Google rating pill */}
        <div className="hero-enter flex flex-wrap items-center gap-2.5 mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E1E6EC] px-3.5 py-1.5 text-[13px] font-medium text-[#0B131E] shadow-xs">
            <span
              aria-hidden="true"
              style={{ backgroundColor: clinic.accentColor }}
              className="h-2 w-2 rounded-full shrink-0"
            />
            <span>{specialty}</span>
            <span aria-hidden="true" className="text-[#4B5565]/50">
              ·
            </span>
            <span className="text-[#4B5565]">
              {neighborhood === city ? city : `${neighborhood}, ${city}`}
            </span>
          </span>

          {clinic.rating !== null && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E1E6EC] px-3.5 py-1.5 text-[13px] font-medium text-[#0B131E] shadow-xs">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 text-amber-500 shrink-0"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span dir="ltr" className="font-semibold tabular-nums">
                {clinic.rating.toFixed(1)}
              </span>
              {clinic.reviewCount !== null && (
                <span className="text-[#4B5565] tabular-nums">
                  ({clinic.reviewCount})
                </span>
              )}
              <span className="text-[#4B5565]">
                {t.hero.verifiedReviewsSuffix}
              </span>
            </span>
          )}
        </div>

        {/* Expressive patient-centric H1 */}
        <h1
          className={`hero-enter font-display font-semibold text-[#0B131E] max-w-5xl text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] ${
            isAr
              ? "leading-[1.24] tracking-normal"
              : "leading-[1.04] tracking-[-0.035em]"
          }`}
        >
          <span>{doctorName}</span>
          <span className="block mt-1.5 text-[0.65em] sm:text-[0.6em] font-medium text-[#4B5565]">
            {clinicName}
          </span>
        </h1>

        {/* Calm clinical promise */}
        <p className="hero-enter mt-5 max-w-2xl text-base sm:text-lg text-[#4B5565] leading-[1.65]">
          {tagline}
        </p>

        {/* Immediate two-button action row */}
        <div className="hero-enter mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("#rdv")}
            style={{ backgroundColor: clinic.accentColor }}
            className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
          >
            {t.hero.primaryCta}
          </button>

          <a
            href={telHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#E1E6EC] px-5 py-3.5 text-sm sm:text-[15px] font-medium text-[#0B131E] shadow-xs transition-colors hover:bg-[#EEF1F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-4 w-4 text-[#4B5565] shrink-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
            <span>{t.hero.secondaryCall}</span>
            <span dir="ltr" className="font-semibold tabular-nums text-[#4B5565]">
              {clinic.phoneDisplay}
            </span>
          </a>
        </div>
      </div>

      {/* Scrub-zoom cinema video portal */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-16">
        <div
          ref={portalRef}
          className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#071A18] border border-[#E1E6EC] shadow-[0_24px_60px_rgba(11,19,30,0.1)] will-change-transform"
        >
          <video
            key={clinic.heroVideo}
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={clinic.heroImage}
            aria-label={videoAlt}
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            className="h-full w-full object-cover"
          >
            <source src={clinic.heroVideo} type="video/mp4" />
          </video>

          <button
            type="button"
            onClick={handleToggleVideo}
            aria-pressed={isPaused}
            aria-label={
              isPaused
                ? isAr
                  ? "تشغيل الفيديو"
                  : "Lire la vidéo"
                : isAr
                  ? "إيقاف الفيديو مؤقتاً"
                  : "Mettre la vidéo en pause"
            }
            className="absolute bottom-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B131E]/65 text-white border border-white/20 backdrop-blur-md transition-colors hover:bg-[#0B131E]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPaused ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Floating bottom-right Live Concierge Dock (appears cleanly once scrolled past hero) */}
      {!dockDismissed && dockVisible && (
        <aside
          aria-label={t.conciergeDock.status}
          className="hidden md:flex fixed bottom-6 end-6 z-30 items-center gap-3 rounded-2xl bg-white/95 border border-[#E1E6EC] shadow-[0_16px_44px_rgba(11,19,30,0.12)] backdrop-blur-md ps-4 pe-2.5 py-2.5 max-w-md"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: clinic.accentColor }}
            className="h-2.5 w-2.5 rounded-full shrink-0"
          />

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-[#4B5565]">
              {t.conciergeDock.status}
            </p>
            <p className="text-[13px] font-semibold text-[#0B131E]">
              {t.conciergeDock.prompt}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#rdv")}
            style={{ backgroundColor: clinic.accentColor }}
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-white shrink-0 transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
          >
            {t.conciergeDock.cta}
          </button>

          <button
            type="button"
            onClick={() => setDockDismissed(true)}
            aria-label={t.conciergeDock.closeLabel}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#4B5565] transition-colors hover:bg-[#EEF1F4] hover:text-[#0B131E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-3.5 w-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </aside>
      )}
    </section>
  );
}
