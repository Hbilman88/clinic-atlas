"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type { ClinicProfile } from "@/config/clinics";
import {
  DICTIONARIES,
  buildWhatsAppBookingUrl,
  getPillars,
  getWhatsAppPreviewText,
  type DayOption,
  type Locale,
  type SlotOption,
} from "@/config/i18n";
import { TreatmentIcon } from "@/components/treatment-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface ClinicLandingProps {
  clinic: ClinicProfile;
}

const DAY_KEYS: DayOption[] = ["today", "tomorrow", "week"];
const SLOT_KEYS: SlotOption[] = ["morning", "afternoon"];

export function ClinicLanding({ clinic }: ClinicLandingProps) {
  const [locale, setLocale] = React.useState<Locale>("fr");
  const [selectedTreatmentId, setSelectedTreatmentId] = React.useState<string>(
    clinic.treatments[0]?.id ?? ""
  );
  const [selectedDay, setSelectedDay] = React.useState<DayOption>("tomorrow");
  const [selectedSlot, setSelectedSlot] = React.useState<SlotOption>("morning");
  const [patientName, setPatientName] = React.useState<string>("");
  const [bookingHighlighted, setBookingHighlighted] = React.useState(false);
  const [bannerDismissed, setBannerDismissed] = React.useState(false);

  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const bookingCardRef = React.useRef<HTMLDivElement>(null);

  const isRtl = locale === "ar";
  const dict = DICTIONARIES[locale];
  const pillars = getPillars(locale, clinic.category);

  // Sync document direction & language when toggling FR | العربية
  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [locale, isRtl]);

  const clinicDisplayName = isRtl ? clinic.nameAr : clinic.name;
  const doctorDisplayName = isRtl ? clinic.doctorNameAr : clinic.doctorName;
  const specialtyDisplay = isRtl ? clinic.specialtyAr : clinic.specialtyFr;
  const taglineDisplay = isRtl ? clinic.taglineAr : clinic.taglineFr;
  const neighborhoodDisplay = isRtl ? clinic.neighborhoodAr : clinic.neighborhood;
  const cityDisplay = isRtl ? clinic.cityAr : clinic.city;
  const addressDisplay = isRtl ? clinic.addressAr : clinic.address;
  const hoursDisplay = isRtl ? clinic.hoursAr : clinic.hoursFr;
  const saturdayHoursDisplay = isRtl
    ? clinic.saturdayHoursAr
    : clinic.saturdayHoursFr;

  const selectedTreatment =
    clinic.treatments.find((t) => t.id === selectedTreatmentId) ??
    clinic.treatments[0];

  const selectedTreatmentTitle = selectedTreatment
    ? isRtl
      ? selectedTreatment.titleAr
      : selectedTreatment.titleFr
    : "";

  const dayLabel = dict.bookingSection.days[selectedDay];
  const slotLabel = dict.bookingSection.slots[selectedSlot];

  const waBookingUrl = buildWhatsAppBookingUrl({
    whatsappIntl: clinic.whatsappIntl,
    clinicName: clinic.name,
    clinicNameAr: clinic.nameAr,
    locale,
    treatmentTitle: selectedTreatmentTitle,
    dayLabel,
    slotLabel,
    patientName,
  });

  const waHeroUrl = buildWhatsAppBookingUrl({
    whatsappIntl: clinic.whatsappIntl,
    clinicName: clinic.name,
    clinicNameAr: clinic.nameAr,
    locale,
    treatmentTitle: selectedTreatmentTitle,
    dayLabel: dict.bookingSection.days.today,
    slotLabel: dict.bookingSection.slots.morning,
    patientName: "",
  });

  const waPreviewText = getWhatsAppPreviewText({
    clinicName: clinic.name,
    clinicNameAr: clinic.nameAr,
    locale,
    treatmentTitle: selectedTreatmentTitle,
    dayLabel,
    slotLabel,
    patientName,
  });

  const telHref = `tel:+${clinic.whatsappIntl}`;
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinic.mapEmbedQuery
  )}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinic.mapEmbedQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  function handleSelectTreatmentAndScroll(treatmentId: string) {
    setSelectedTreatmentId(treatmentId);
    setBookingHighlighted(true);
    const target = document.getElementById("rdv");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 380);
    window.setTimeout(() => {
      setBookingHighlighted(false);
    }, 800);
  }

  const pillarIcons = [ScanLine, ShieldCheck, FileCheck2];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={
        {
          "--clinic-accent": clinic.accentColor,
          "--clinic-accent-soft": clinic.accentSoft,
        } as React.CSSProperties
      }
      className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0F172A] overflow-x-clip pb-20 md:pb-0"
    >
      {/* 1. Top Trust & Contact Bar */}
      <div className="bg-[#0F172A] text-slate-100 border-b border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <span
                className="size-2 rounded-full bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>{dict.statusOpenLabel}</span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-300 hidden sm:inline font-mono tabular-nums">
                {hoursDisplay}
              </span>
            </span>

            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="size-3.5 text-teal-400 shrink-0" aria-hidden="true" />
              <span>
                {neighborhoodDisplay}, {cityDisplay}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3 ms-auto">
            <a
              href={telHref}
              dir="ltr"
              style={{ direction: "ltr", unicodeBidi: "bidi-override" }}
              className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] font-medium text-white hover:text-teal-300 transition-colors py-1 whitespace-nowrap"
            >
              <Phone className="size-3.5 text-teal-400 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{clinic.phoneDisplay}</span>
            </a>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full bg-slate-800 p-0.5 border border-slate-700"
            >
              <button
                type="button"
                onClick={() => setLocale("fr")}
                aria-pressed={locale === "fr"}
                className={cn(
                  "clinic-pressable px-2.5 py-1 rounded-full text-xs font-semibold transition-colors",
                  locale === "fr"
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-slate-300 hover:text-white"
                )}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("ar")}
                aria-pressed={locale === "ar"}
                className={cn(
                  "clinic-pressable px-2.5 py-1 rounded-full text-xs font-semibold transition-colors",
                  locale === "ar"
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-slate-300 hover:text-white"
                )}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="flex items-center gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg"
          >
            <div
              className="size-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
              style={{ backgroundColor: clinic.accentColor }}
            >
              <Sparkles className="size-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-semibold text-[#0F172A] truncate leading-tight">
                {clinicDisplayName}
              </p>
              <p className="text-xs text-slate-500 truncate leading-tight mt-0.5">
                {doctorDisplayName}
              </p>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#soins"
              className="hover:text-[#0F172A] transition-colors py-1"
            >
              {dict.nav.treatments}
            </a>
            <a
              href="#normes"
              className="hover:text-[#0F172A] transition-colors py-1"
            >
              {dict.nav.standards}
            </a>
            <a
              href="#rdv"
              className="hover:text-[#0F172A] transition-colors py-1"
            >
              {dict.nav.booking}
            </a>
            <a
              href="#acces"
              className="hover:text-[#0F172A] transition-colors py-1"
            >
              {dict.nav.location}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#rdv"
              className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl px-4 min-h-[42px] text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
              style={{ backgroundColor: clinic.accentColor }}
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>{dict.nav.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200/70 bg-gradient-to-b from-white via-[#FAFAFA] to-[#FAFAFA]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium border"
                    style={{
                      backgroundColor: clinic.accentSoft,
                      color: clinic.accentColor,
                      borderColor: `color-mix(in srgb, ${clinic.accentColor} 22%, transparent)`,
                    }}
                  >
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>{specialtyDisplay}</span>
                  </span>

                  {clinic.rating !== null && clinic.reviewCount !== null ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0F172A] shadow-2xs">
                      <Star
                        className="size-4 fill-amber-400 text-amber-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono font-semibold tabular-nums">
                        {clinic.rating.toFixed(1)}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600">
                        <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                          {clinic.reviewCount}
                        </span>{" "}
                        {dict.hero.verifiedReviewsSuffix}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-700 shadow-2xs">
                      <ShieldCheck
                        className="size-4 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{dict.hero.approvedCenterBadge}</span>
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#0F172A] leading-[1.15]">
                    {clinicDisplayName}
                  </h1>
                  <p className="text-base sm:text-lg font-medium text-slate-700">
                    {doctorDisplayName} — {neighborhoodDisplay}, {cityDisplay}
                  </p>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                    {taglineDisplay}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <a
                    href={waHeroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl px-5 min-h-[50px] text-[15px] font-semibold text-white shadow-sm transition-opacity hover:opacity-95 whitespace-nowrap"
                    style={{ backgroundColor: clinic.accentColor }}
                  >
                    <MessageCircle className="size-4.5 shrink-0" aria-hidden="true" />
                    <span>{dict.hero.primaryCta}</span>
                    <ArrowRight
                      className="size-4 shrink-0 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={telHref}
                    className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 min-h-[50px] text-sm sm:text-[15px] font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <Phone className="size-4 shrink-0 text-slate-600" aria-hidden="true" />
                    <span>{dict.hero.secondaryCall}</span>
                    <span
                      dir="ltr"
                      style={{ direction: "ltr", unicodeBidi: "bidi-override" }}
                      className="font-mono text-sm text-slate-600 tabular-nums whitespace-nowrap"
                    >
                      {clinic.phoneDisplay}
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Visual Card Column */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={clinic.heroImage}
                      alt={isRtl ? clinic.heroImageAltAr : clinic.heroImageAltFr}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-5 space-y-3 bg-white border-t border-slate-100">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex size-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                          <CalendarCheck className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                            {dict.hero.cardStatusLabel}
                          </p>
                          <p className="text-sm font-medium text-[#0F172A]">
                            {dict.hero.cardInstantReply}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck
                          className="size-3.5 text-teal-700 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{dict.hero.cardMutuelleNote}</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-500">
                        {hoursDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Treatments & Care Grid (6 Cards) */}
        <section id="soins" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                style={{ color: clinic.accentColor }}
              >
                {dict.treatmentsSection.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {clinic.category === "physio"
                  ? dict.treatmentsSection.titlePhysio
                  : dict.treatmentsSection.titleDental}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {clinic.category === "physio"
                  ? dict.treatmentsSection.subtitlePhysio
                  : dict.treatmentsSection.subtitleDental}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {clinic.treatments.map((treatment) => {
                const title = isRtl ? treatment.titleAr : treatment.titleFr;
                const description = isRtl
                  ? treatment.descriptionAr
                  : treatment.descriptionFr;
                const tag = isRtl ? treatment.tagAr : treatment.tagFr;
                const isSelected = selectedTreatmentId === treatment.id;

                return (
                  <article
                    key={treatment.id}
                    className={cn(
                      "clinic-card-hover flex flex-col justify-between rounded-2xl bg-white border p-6 shadow-2xs",
                      isSelected
                        ? "border-teal-600/50 ring-1 ring-teal-600/15"
                        : "border-slate-200/90"
                    )}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className="size-11 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: clinic.accentSoft,
                            color: clinic.accentColor,
                          }}
                        >
                          <TreatmentIcon name={treatment.icon} className="size-5" />
                        </div>

                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                          {tag}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-[#0F172A] leading-snug">
                          {title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleSelectTreatmentAndScroll(treatment.id)}
                        className="clinic-pressable w-full justify-between min-h-[44px] rounded-xl border-slate-200 bg-slate-50/70 hover:bg-white text-[#0F172A] font-medium px-4"
                      >
                        <span>{dict.treatmentsSection.cardCta}</span>
                        <ArrowRight
                          className="size-4 text-slate-500 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Why Choose Our Clinic & Hygiene Standards */}
        <section
          id="normes"
          className="py-14 sm:py-20 bg-white border-y border-slate-200/80"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:items-end">
              <div className="lg:col-span-7 space-y-2.5">
                <p
                  className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                  style={{ color: clinic.accentColor }}
                >
                  {dict.standardsSection.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                  {dict.standardsSection.title}
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {dict.standardsSection.subtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFAFA] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-slate-200 grid grid-cols-1 md:grid-cols-3">
              {pillars.map((pillar, index) => {
                const IconComponent = pillarIcons[index] ?? ShieldCheck;
                return (
                  <div key={pillar.title} className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="size-11 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: clinic.accentSoft,
                          color: clinic.accentColor,
                        }}
                      >
                        <IconComponent className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-[#0F172A]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Interactive WhatsApp Appointment Builder */}
        <section id="rdv" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2.5">
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                style={{ color: clinic.accentColor }}
              >
                {dict.bookingSection.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {dict.bookingSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {dict.bookingSection.subtitle}
              </p>
            </div>

            <div
              ref={bookingCardRef}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl transition-shadow",
                bookingHighlighted && "booking-highlight"
              )}
            >
              {/* Form Controls */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
                {/* Treatment Select */}
                <div className="space-y-2">
                  <Label
                    htmlFor="treatment-select"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    {dict.bookingSection.treatmentLabel}
                  </Label>
                  <Select
                    value={selectedTreatmentId}
                    onValueChange={(value) => {
                      if (value) setSelectedTreatmentId(value);
                    }}
                  >
                    <SelectTrigger
                      id="treatment-select"
                      className="w-full min-h-[46px] rounded-xl border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
                    >
                      <SelectValue>
                        {(val: string | null) => {
                          const found = clinic.treatments.find(
                            (t) => t.id === val
                          );
                          if (!found) return selectedTreatmentTitle;
                          return isRtl ? found.titleAr : found.titleFr;
                        }}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {clinic.treatments.map((t) => (
                        <SelectItem
                          key={t.id}
                          value={t.id}
                          className="py-2.5 text-sm"
                        >
                          {isRtl ? t.titleAr : t.titleFr}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Preferred Day */}
                <div className="space-y-2.5">
                  <span className="block text-sm font-semibold text-[#0F172A]">
                    {dict.bookingSection.dayLabel}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label={dict.bookingSection.dayLabel}
                    className="grid grid-cols-3 gap-2.5"
                  >
                    {DAY_KEYS.map((dayKey) => {
                      const active = selectedDay === dayKey;
                      return (
                        <button
                          key={dayKey}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedDay(dayKey)}
                          className={cn(
                            "clinic-pressable min-h-[44px] rounded-xl border px-3 py-2 text-sm font-medium transition-colors text-center",
                            active
                              ? "border-transparent text-white shadow-2xs"
                              : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                          )}
                          style={
                            active
                              ? { backgroundColor: clinic.accentColor }
                              : undefined
                          }
                        >
                          {dict.bookingSection.days[dayKey]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slot */}
                <div className="space-y-2.5">
                  <span className="block text-sm font-semibold text-[#0F172A]">
                    {dict.bookingSection.slotLabel}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label={dict.bookingSection.slotLabel}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    {SLOT_KEYS.map((slotKey) => {
                      const active = selectedSlot === slotKey;
                      return (
                        <button
                          key={slotKey}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedSlot(slotKey)}
                          className={cn(
                            "clinic-pressable min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2",
                            active
                              ? "border-transparent text-white shadow-2xs"
                              : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                          )}
                          style={
                            active
                              ? { backgroundColor: clinic.accentColor }
                              : undefined
                          }
                        >
                          <Clock className="size-4 shrink-0" aria-hidden="true" />
                          <span>{dict.bookingSection.slots[slotKey]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Patient Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="patient-name-input"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    {dict.bookingSection.nameLabel}
                  </Label>
                  <Input
                    ref={nameInputRef}
                    id="patient-name-input"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={dict.bookingSection.namePlaceholder}
                    className="min-h-[46px] rounded-xl border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
                  />
                </div>
              </div>

              {/* Live WhatsApp Preview & Launch */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800">
                    <div>
                      <p className="text-xs font-medium text-teal-300 uppercase tracking-wider">
                        {dict.bookingSection.previewLabel}
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {clinicDisplayName}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-xs text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full tabular-nums"
                    >
                      {clinic.phoneDisplay}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-slate-800/90 border border-slate-700/80 p-4 text-sm text-slate-100 whitespace-pre-line leading-relaxed">
                    {waPreviewText}
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={waBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-booking-submit"
                    className="clinic-pressable w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 min-h-[52px] text-base shadow-sm transition-colors"
                  >
                    <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                    <span>{dict.bookingSection.submitCta}</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="text-center text-xs text-slate-400">
                    {dict.bookingSection.reassurance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Location & Hours */}
        <section
          id="acces"
          className="py-14 sm:py-20 bg-white border-t border-slate-200/80"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                style={{ color: clinic.accentColor }}
              >
                {dict.locationSection.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {dict.locationSection.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="size-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: clinic.accentSoft,
                        color: clinic.accentColor,
                      }}
                    >
                      <Clock className="size-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        {dict.locationSection.hoursHeading}
                      </h3>
                      <p className="text-sm text-slate-700 font-mono tabular-nums">
                        {hoursDisplay}
                      </p>
                      <p className="text-sm text-slate-600 font-mono tabular-nums">
                        {saturdayHoursDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div
                      className="size-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: clinic.accentSoft,
                        color: clinic.accentColor,
                      }}
                    >
                      <MapPin className="size-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        {dict.locationSection.addressHeading}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {addressDisplay}
                      </p>
                      <p className="text-xs text-slate-500">
                        {neighborhoodDisplay}, {cityDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div
                      className="size-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: clinic.accentSoft,
                        color: clinic.accentColor,
                      }}
                    >
                      <Phone className="size-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        {dict.locationSection.phoneHeading}
                      </h3>
                      <a
                        href={telHref}
                        dir="ltr"
                        style={{ direction: "ltr", unicodeBidi: "bidi-override" }}
                        className="inline-block text-sm font-mono font-semibold text-[#0F172A] hover:underline tabular-nums whitespace-nowrap"
                      >
                        {clinic.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 min-h-[44px] text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors"
                >
                  <MapPin className="size-4 text-slate-600 shrink-0" aria-hidden="true" />
                  <span>{dict.locationSection.directionsCta}</span>
                  <ArrowUpRight className="size-4 text-slate-500 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 min-h-[300px] sm:min-h-[360px]">
                <iframe
                  title={`${dict.locationSection.mapTitlePrefix} ${clinicDisplayName}`}
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#FAFAFA] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {clinicDisplayName} — {dict.footer.rightsPrefix}
          </p>
          <p>{dict.footer.demoNote}</p>
        </div>
      </footer>

      {/* 6b. Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={telHref}
            className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white min-h-[46px] px-3 text-sm font-semibold text-[#0F172A]"
          >
            <Phone className="size-4 shrink-0 text-slate-700" aria-hidden="true" />
            <span>{dict.mobileBar.call}</span>
          </a>

          <a
            href={waBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clinic-pressable inline-flex items-center justify-center gap-2 rounded-xl min-h-[46px] px-3 text-sm font-semibold text-white"
            style={{ backgroundColor: clinic.accentColor }}
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>{dict.mobileBar.whatsapp}</span>
          </a>
        </div>
      </div>

      {/* 7. Subtle Dismissible Agency Preview Banner */}
      {!bannerDismissed ? (
        <aside
          aria-label="Agency demo attribution"
          className="fixed bottom-[4.75rem] start-3 end-3 md:end-auto md:bottom-4 md:start-4 z-30 flex justify-start pointer-events-none"
        >
          <div className="pointer-events-auto inline-flex items-center gap-2 max-w-full rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md py-1 ps-3 pe-1.5 text-[11px] sm:text-xs text-slate-600">
            <span className="truncate min-w-0 font-medium">
              {dict.agencyBanner.text}
            </span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label={dict.agencyBanner.closeLabel}
              className="clinic-pressable inline-flex items-center justify-center size-6 rounded-full text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 shrink-0 transition-colors"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
