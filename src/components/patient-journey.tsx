"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ClinicProfile } from "@/config/clinics";
import type { Dictionary, Locale } from "@/config/i18n";

gsap.registerPlugin(ScrollTrigger);

interface JourneyFrame {
  src: string;
  captionFr: string;
  captionAr: string;
}

function getJourneyFrames(clinic: ClinicProfile): JourneyFrame[] {
  const isDental = clinic.category === "dental";

  return [
    {
      src: "/media/pillar-3d-scan.jpg",
      captionFr: isDental
        ? "Diagnostic numérique 3D pour un plan de soin expliqué en toute clarté"
        : "Bilan fonctionnel détaillé et plateau technique adapté à votre récupération",
      captionAr: isDental
        ? "تشخيص رقمي ثلاثي الأبعاد لخطة علاج واضحة ومفهومة قبل البدء"
        : "تقييم حركي دقيق وتجهيزات طبية حديثة ملائمة لبرنامج تعافيكم",
    },
    {
      src: "/media/pillar-sterilization.jpg",
      captionFr:
        "Chaîne de stérilisation et protocoles d'hygiène stricts entre chaque patient",
      captionAr:
        "سلسلة تعقيم متكاملة وبروتوكولات نظافة صارمة بين كل مريض وآخر",
    },
    {
      src: "/media/pillar-lounge.jpg",
      captionFr:
        "Un accueil calme et ponctuel conçu pour réduire toute appréhension",
      captionAr: "استقبال هادئ ومواعيد مضبوطة في أجواء مريحة تبعث على الاطمئنان",
    },
    {
      src: isDental
        ? "/media/treatment-aligners.jpg"
        : "/media/treatment-physio-manual.jpg",
      captionFr: isDental
        ? "Soins conservateurs et alignement sur mesure, à votre rythme"
        : "Thérapie manuelle douce et progression respectant votre confort",
      captionAr: isDental
        ? "علاجات دقيقة وتقويم مخصص يراعي راحتكم في كل خطوة"
        : "علاج يدوي لطيف وتدرج علاجي يحترم قدرة الجسم وراحتكم",
    },
  ];
}

export function PatientJourney({
  clinic,
  locale,
  t,
}: {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const isAr = locale === "ar";
  const frames = getJourneyFrames(clinic);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const photos = gsap.utils.toArray<HTMLElement>(".journey-photo");
        photos.forEach((photo) => {
          gsap.fromTo(
            photo,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: photo.parentElement ?? photo,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="parcours"
      className="bg-[#F7F8FA] border-t border-[#E1E6EC] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B131E] sm:text-4xl lg:leading-[1.15]">
                {t.reassuranceSection.title}
              </h2>
              <p className="text-base leading-relaxed text-[#4B5565] sm:text-lg">
                {t.reassuranceSection.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {t.reassuranceSection.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E1E6EC] bg-white p-6"
                >
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: clinic.accentSoft,
                      color: clinic.accentColor,
                    }}
                  >
                    {item.badge}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-[#0B131E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5565]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            {frames.map((frame, index) => {
              const caption = isAr ? frame.captionAr : frame.captionFr;
              return (
                <figure key={frame.src} className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E1E6EC] bg-[#EEF1F4]">
                    <div className="journey-photo relative h-full w-full scale-[1.12] will-change-transform">
                      <Image
                        src={frame.src}
                        alt={caption}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        priority={index === 0}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="px-1 text-sm leading-relaxed text-[#4B5565]">
                    {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
