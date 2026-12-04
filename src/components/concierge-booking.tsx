"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CLINIC_SLUGS, type ClinicProfile } from "@/config/clinics";
import {
  buildWhatsAppBookingUrl,
  getWhatsAppPreviewText,
  type DayOption,
  type Dictionary,
  type Locale,
  type SlotOption,
} from "@/config/i18n";

export interface ConciergeBookingProps {
  clinic: ClinicProfile;
  locale: Locale;
  t: Dictionary;
  selectedTreatmentId: string;
  onSelectTreatment: (id: string) => void;
}

const DAY_KEYS: DayOption[] = ["today", "tomorrow", "week"];
const SLOT_KEYS: SlotOption[] = ["morning", "afternoon"];

export function ConciergeBooking({
  clinic,
  locale,
  t,
  selectedTreatmentId,
  onSelectTreatment,
}: ConciergeBookingProps) {
  const isAr = locale === "ar";
  const [patientName, setPatientName] = useState("");
  const [preferredDay, setPreferredDay] = useState<DayOption>("today");
  const [preferredSlot, setPreferredSlot] = useState<SlotOption>("morning");
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const selectedTreatment = useMemo(
    () =>
      clinic.treatments.find((item) => item.id === selectedTreatmentId) ??
      clinic.treatments[0],
    [clinic.treatments, selectedTreatmentId]
  );

  const treatmentTitle = selectedTreatment
    ? isAr
      ? selectedTreatment.titleAr
      : selectedTreatment.titleFr
    : "";

  const dayLabel = t.bookingSection.days[preferredDay];
  const slotLabel = t.bookingSection.slots[preferredSlot];

  const previewText = useMemo(
    () =>
      getWhatsAppPreviewText({
        clinicName: clinic.name,
        clinicNameAr: clinic.nameAr,
        locale,
        treatmentTitle,
        dayLabel,
        slotLabel,
        patientName,
      }),
    [
      clinic.name,
      clinic.nameAr,
      locale,
      treatmentTitle,
      dayLabel,
      slotLabel,
      patientName,
    ]
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppBookingUrl({
        whatsappIntl: clinic.whatsappIntl,
        clinicName: clinic.name,
        clinicNameAr: clinic.nameAr,
        locale,
        treatmentTitle,
        dayLabel,
        slotLabel,
        patientName,
      }),
    [
      clinic.whatsappIntl,
      clinic.name,
      clinic.nameAr,
      locale,
      treatmentTitle,
      dayLabel,
      slotLabel,
      patientName,
    ]
  );

  const telHref = `tel:+${clinic.whatsappIntl}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinic.mapEmbedQuery
  )}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    clinic.mapEmbedQuery
  )}&output=embed`;

  const clinicDisplayName = isAr ? clinic.nameAr : clinic.name;
  const clinicCity = isAr ? clinic.cityAr : clinic.city;

  return (
    <>
      <section
        id="rdv"
        className="bg-[#FFFFFF] border-t border-[#E1E6EC] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 cols: Interactive WhatsApp Appointment Builder */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E1E6EC] bg-[#F7F8FA] p-6 sm:p-10 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E6EC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B5565]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: clinic.accentColor }}
                  />
                  <span>{t.bookingSection.eyebrow}</span>
                </div>

                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B131E] sm:text-4xl lg:leading-[1.15]">
                  {t.bookingSection.title}
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-[#4B5565]">
                  {t.bookingSection.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="concierge-patient-name"
                    className="block text-xs font-medium text-[#4B5565]"
                  >
                    {t.bookingSection.nameLabel}
                  </label>
                  <input
                    id="concierge-patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t.bookingSection.namePlaceholder}
                    className="w-full rounded-xl border border-[#E1E6EC] bg-white px-4 py-2.5 text-sm text-[#0B131E] placeholder:text-[#4B5565]/60 focus:outline-none focus:ring-2 focus:ring-[#0B131E]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="concierge-treatment-select"
                    className="block text-xs font-medium text-[#4B5565]"
                  >
                    {t.bookingSection.treatmentLabel}
                  </label>
                  <select
                    id="concierge-treatment-select"
                    value={selectedTreatment?.id ?? ""}
                    onChange={(e) => onSelectTreatment(e.target.value)}
                    className="w-full rounded-xl border border-[#E1E6EC] bg-white px-4 py-2.5 text-sm text-[#0B131E] focus:outline-none focus:ring-2 focus:ring-[#0B131E]/15"
                  >
                    {clinic.treatments.map((item) => (
                      <option key={item.id} value={item.id}>
                        {isAr ? item.titleAr : item.titleFr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Day */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#4B5565]">
                  {t.bookingSection.dayLabel}
                </span>
                <div
                  role="group"
                  aria-label={t.bookingSection.dayLabel}
                  className="grid grid-cols-3 gap-2"
                >
                  {DAY_KEYS.map((dayKey) => {
                    const isActive = preferredDay === dayKey;
                    return (
                      <button
                        key={dayKey}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setPreferredDay(dayKey)}
                        className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E] ${
                          isActive
                            ? "border-transparent text-white shadow-xs"
                            : "border-[#E1E6EC] bg-white text-[#0B131E] hover:bg-[#EEF1F4]"
                        }`}
                        style={
                          isActive
                            ? { backgroundColor: clinic.accentColor }
                            : undefined
                        }
                      >
                        {t.bookingSection.days[dayKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Slot */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#4B5565]">
                  {t.bookingSection.slotLabel}
                </span>
                <div
                  role="group"
                  aria-label={t.bookingSection.slotLabel}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                >
                  {SLOT_KEYS.map((slotKey) => {
                    const isActive = preferredSlot === slotKey;
                    return (
                      <button
                        key={slotKey}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setPreferredSlot(slotKey)}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E] ${
                          isActive
                            ? "border-transparent text-white shadow-xs"
                            : "border-[#E1E6EC] bg-white text-[#0B131E] hover:bg-[#EEF1F4]"
                        }`}
                        style={
                          isActive
                            ? { backgroundColor: clinic.accentColor }
                            : undefined
                        }
                      >
                        {t.bookingSection.slots[slotKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live WhatsApp Message Preview */}
              <div className="rounded-2xl border border-[#E1E6EC] bg-white p-4 sm:p-5 space-y-2">
                <span className="block text-xs font-medium text-[#4B5565]">
                  {t.bookingSection.previewLabel}
                </span>
                <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-[#0B131E]">
                  {previewText}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: clinic.accentColor }}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.bookingSection.submitCta}</span>
                </a>
                <p className="text-center text-xs text-[#4B5565]">
                  {t.bookingSection.reassurance}
                </p>
              </div>
            </div>

            {/* Right 5 cols: Location card & Google Maps iframe */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#E1E6EC] bg-[#F7F8FA] p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-medium text-[#4B5565]">
                    {t.locationSection.eyebrow}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0B131E]">
                    {t.locationSection.title}
                  </h3>
                </div>

                <div className="space-y-4 text-sm text-[#0B131E]">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-4 w-4 mt-1 shrink-0"
                      style={{ color: clinic.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-[#4B5565]">
                        {t.locationSection.addressHeading}
                      </p>
                      <p className="leading-relaxed">
                        {isAr ? clinic.addressAr : clinic.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="h-4 w-4 mt-1 shrink-0"
                      style={{ color: clinic.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-[#4B5565]">
                        {t.locationSection.hoursHeading}
                      </p>
                      <p className="font-medium">
                        {isAr ? clinic.hoursAr : clinic.hoursFr}
                      </p>
                      <p className="text-[#4B5565]">
                        {isAr ? clinic.saturdayHoursAr : clinic.saturdayHoursFr}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-4 w-4 mt-1 shrink-0"
                      style={{ color: clinic.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-[#4B5565]">
                        {t.locationSection.phoneHeading}
                      </p>
                      <a
                        href={telHref}
                        dir="ltr"
                        className="inline-block font-semibold tabular-nums text-[#0B131E] hover:underline"
                      >
                        {clinic.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E1E6EC] bg-white px-5 py-3 text-sm font-medium text-[#0B131E] transition-colors hover:bg-[#EEF1F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B131E]"
                >
                  <span>{t.locationSection.directionsCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#4B5565]" aria-hidden="true" />
                </a>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#E1E6EC] bg-[#EEF1F4] aspect-[16/10]">
                <iframe
                  title={`${t.locationSection.mapTitlePrefix} ${clinic.name}`}
                  src={mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F7F8FA] border-t border-[#E1E6EC] py-8 pb-24 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B5565]">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-start">
            <p>
              © {new Date().getFullYear()} {t.footer.rightsPrefix} ·{" "}
              <span className="font-medium text-[#0B131E]">
                {clinicDisplayName}
              </span>{" "}
              ({clinicCity})
            </p>
            <span className="hidden sm:inline text-[#E1E6EC]" aria-hidden="true">
              |
            </span>
            <p>{t.footer.demoNote}</p>
          </div>

          {/* Expandable / Dismissible Demo Switcher Pill */}
          <div className="relative">
            {switcherOpen ? (
              <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#E1E6EC] bg-white px-3 py-1.5 shadow-xs">
                {CLINIC_SLUGS.map((slug) => (
                  <a
                    key={slug}
                    href={`/?client=${slug}`}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                      clinic.slug === slug
                        ? "text-white"
                        : "text-[#4B5565] hover:text-[#0B131E] hover:bg-[#EEF1F4]"
                    }`}
                    style={
                      clinic.slug === slug
                        ? { backgroundColor: clinic.accentColor }
                        : undefined
                    }
                  >
                    {slug}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setSwitcherOpen(false)}
                  aria-label="Close demo switcher"
                  className="ms-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[#4B5565] hover:bg-[#EEF1F4] hover:text-[#0B131E]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSwitcherOpen(true)}
                className="rounded-full border border-[#E1E6EC] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#4B5565] transition-colors hover:bg-[#EEF1F4] hover:text-[#0B131E]"
              >
                Demo: {clinic.slug}
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#E1E6EC] bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] flex items-center gap-2.5">
        <a
          href={telHref}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#E1E6EC] bg-[#F7F8FA] py-2.5 text-xs font-semibold text-[#0B131E] transition-colors hover:bg-[#EEF1F4]"
        >
          <Phone
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: clinic.accentColor }}
            aria-hidden="true"
          />
          <span>{t.mobileBar.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ backgroundColor: clinic.accentColor }}
          className="flex-[1.4] inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:brightness-110"
        >
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
      </div>
    </>
  );
}
