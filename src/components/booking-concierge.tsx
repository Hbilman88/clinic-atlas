"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { CLINIC_SLUGS, type ClinicProfile } from "@/config/clinics";
import type { Locale, Dictionary } from "@/config/i18n";

interface BookingConciergeProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  selectedTreatmentId: string;
  onSelectTreatment: (id: string) => void;
}

export function BookingConcierge({
  clinic,
  locale,
  t,
  selectedTreatmentId,
  onSelectTreatment,
}: BookingConciergeProps) {
  const isRtl = locale === "ar";
  const [patientName, setPatientName] = useState("");
  const [preferredSlot, setPreferredSlot] = useState<"morning" | "afternoon">("morning");
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const selectedTreatment = useMemo(
    () =>
      clinic.treatments.find((tr) => tr.id === selectedTreatmentId) ??
      clinic.treatments[0],
    [clinic.treatments, selectedTreatmentId]
  );

  const slotLabel = t.bookingSection.slots[preferredSlot];

  const whatsappMessage = useMemo(() => {
    const treatmentLabel = isRtl
      ? selectedTreatment.titleAr
      : selectedTreatment.titleFr;
    const namePart = patientName.trim()
      ? isRtl
        ? `الاسم: ${patientName.trim()}`
        : `Nom : ${patientName.trim()}`
      : "";

    if (isRtl) {
      return `السلام عليكم، أود حجز موعد في ${clinic.nameAr}.\nالعلاج المطلوب: ${treatmentLabel}\nالفترة المفضلة: ${slotLabel}${namePart ? `\n${namePart}` : ""}`;
    }
    return `Bonjour, je souhaite prendre rendez-vous au ${clinic.name}.\nSoin souhaité : ${treatmentLabel}\nCréneau préféré : ${slotLabel}${namePart ? `\n${namePart}` : ""}`;
  }, [clinic.name, clinic.nameAr, isRtl, patientName, selectedTreatment, slotLabel]);

  const whatsappUrl = `https://wa.me/${clinic.whatsappIntl}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    clinic.mapEmbedQuery
  )}&output=embed`;

  return (
    <>
      <section
        id="rdv"
        className="border-t border-[#E2DDD5] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 cols: Concierge WhatsApp Builder */}
            <div className="lg:col-span-7 reveal-up rounded-2xl border border-[#E2DDD5] bg-[#F6F4F2] p-6 sm:p-10 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#57606F]">
                  {t.bookingSection.eyebrow}
                </span>
                <h2
                  className={`text-3xl sm:text-4xl tracking-[-0.02em] text-[#141E30] ${
                    isRtl
                      ? "font-[var(--font-arabic-serif)] font-bold"
                      : "font-serif font-normal"
                  }`}
                >
                  {t.bookingSection.title}
                </h2>
                <p className="text-sm sm:text-base text-[#57606F]">
                  {t.bookingSection.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#57606F]"
                  >
                    {t.bookingSection.nameLabel}
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t.bookingSection.namePlaceholder}
                    className="w-full rounded-xl border border-[#D5CFC5] bg-white px-4 py-2.5 text-sm text-[#141E30] placeholder:text-[#57606F]/60 focus:outline-none focus:ring-2 focus:ring-[#141E30]/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="treatment-select"
                    className="block text-xs font-mono uppercase tracking-wider text-[#57606F]"
                  >
                    {t.bookingSection.treatmentLabel}
                  </label>
                  <select
                    id="treatment-select"
                    value={selectedTreatment.id}
                    onChange={(e) => onSelectTreatment(e.target.value)}
                    className="w-full rounded-xl border border-[#D5CFC5] bg-white px-4 py-2.5 text-sm text-[#141E30] focus:outline-none focus:ring-2 focus:ring-[#141E30]/20"
                  >
                    {clinic.treatments.map((item) => (
                      <option key={item.id} value={item.id}>
                        {isRtl ? item.titleAr : item.titleFr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-mono uppercase tracking-wider text-[#57606F]">
                  {t.bookingSection.slotLabel}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ["morning", t.bookingSection.slots.morning],
                      ["afternoon", t.bookingSection.slots.afternoon],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreferredSlot(key)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        preferredSlot === key
                          ? "border-[#141E30] bg-[#141E30] text-white"
                          : "border-[#D5CFC5] bg-white text-[#141E30] hover:bg-[#EFECE6]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live WhatsApp Message Preview */}
              <div className="rounded-xl border border-[#E2DDD5] bg-white p-4 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#57606F]">
                  {isRtl ? "معاينة رسالة واتساب" : "Aperçu du message WhatsApp"}
                </span>
                <p className="whitespace-pre-line text-xs sm:text-sm text-[#141E30] leading-relaxed">
                  {whatsappMessage}
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-95"
                style={{ backgroundColor: clinic.accentColor }}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.bookingSection.submitCta}</span>
              </a>
            </div>

            {/* Right 5 cols: Location, Schedule & Map */}
            <div className="lg:col-span-5 reveal-up space-y-6">
              <div className="rounded-2xl border border-[#E2DDD5] bg-[#F6F4F2] p-6 sm:p-8 space-y-5">
                <h3
                  className={`text-2xl text-[#141E30] ${
                    isRtl
                      ? "font-[var(--font-arabic-serif)] font-bold"
                      : "font-serif"
                  }`}
                >
                  {t.locationSection.title}
                </h3>

                <div className="space-y-4 text-sm text-[#141E30]">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-4 w-4 mt-0.5 shrink-0"
                      style={{ color: clinic.accentColor }}
                    />
                    <span>{isRtl ? clinic.addressAr : clinic.address}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="h-4 w-4 mt-0.5 shrink-0"
                      style={{ color: clinic.accentColor }}
                    />
                    <div className="space-y-0.5 font-mono text-xs">
                      <p>{isRtl ? clinic.hoursAr : clinic.hoursFr}</p>
                      <p className="text-[#57606F]">
                        {isRtl ? clinic.saturdayHoursAr : clinic.saturdayHoursFr}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0"
                      style={{ color: clinic.accentColor }}
                    />
                    <a
                      href={`tel:${clinic.whatsappIntl.replace(/^212/, "+212")}`}
                      dir="ltr"
                      className="font-mono text-xs hover:underline"
                    >
                      {clinic.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E2DDD5] bg-[#EFECE6] aspect-[16/10]">
                <iframe
                  title={clinic.name}
                  src={mapSrc}
                  className="h-full w-full border-0 grayscale-[20%] contrast-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2DDD5] bg-[#F6F4F2] py-8 pb-24 md:pb-8">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57606F]">
          <p>
            © {new Date().getFullYear()} {isRtl ? clinic.nameAr : clinic.name} —{" "}
            {isRtl ? clinic.cityAr : clinic.city}
          </p>

          {/* Agency Demo Switcher Pill */}
          <div className="relative">
            {switcherOpen ? (
              <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#D5CFC5] bg-white px-3 py-1.5 shadow-sm">
                {CLINIC_SLUGS.map((slug) => (
                  <a
                    key={slug}
                    href={`/?client=${slug}`}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                      clinic.slug === slug
                        ? "bg-[#141E30] text-white"
                        : "text-[#57606F] hover:text-[#141E30]"
                    }`}
                  >
                    {slug}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setSwitcherOpen(false)}
                  aria-label="Close demo switcher"
                  className="ml-1 text-[#57606F] hover:text-[#141E30]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSwitcherOpen(true)}
                className="rounded-full border border-[#D5CFC5] bg-white px-3 py-1 font-mono text-[11px] text-[#57606F] hover:text-[#141E30] transition-colors"
              >
                Demo: {clinic.slug}
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#E2DDD5] bg-white/95 backdrop-blur-md px-4 py-2.5 flex items-center gap-2.5">
        <a
          href={`tel:${clinic.whatsappIntl.replace(/^212/, "+212")}`}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#D5CFC5] bg-[#F6F4F2] py-2.5 text-xs font-medium text-[#141E30]"
        >
          <Phone className="h-3.5 w-3.5" style={{ color: clinic.accentColor }} />
          <span>{t.mobileBar.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.4] inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-medium text-white"
          style={{ backgroundColor: clinic.accentColor }}
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
      </div>
    </>
  );
}
