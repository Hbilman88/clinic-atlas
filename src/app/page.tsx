import { Suspense } from "react";
import type { Metadata } from "next";
import { ClinicLanding } from "@/components/clinic-landing";
import { getClinicBySlug } from "@/config/clinics";

interface HomePageProps {
  searchParams: Promise<{ client?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const clinic = getClinicBySlug(params?.client);

  return {
    title: `${clinic.name} — ${clinic.doctorName} | ${clinic.city}`,
    description: `${clinic.specialtyFr}. ${clinic.taglineFr} Prenez rendez-vous sur WhatsApp au ${clinic.phoneDisplay}.`,
    openGraph: {
      title: `${clinic.name} — ${clinic.doctorName}`,
      description: clinic.taglineFr,
      type: "website",
      locale: "fr_MA",
    },
  };
}

async function ClinicPageContent({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const clinic = getClinicBySlug(params?.client);
  return <ClinicLanding key={clinic.slug} clinic={clinic} />;
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-teal-700 border-t-transparent animate-spin" />
        </div>
      }
    >
      <ClinicPageContent searchParams={searchParams} />
    </Suspense>
  );
}
