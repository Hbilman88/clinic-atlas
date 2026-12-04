export type ClinicCategory = "dental" | "physio";
export type CareIntentId = "all" | "urgent" | "prevention" | "aesthetic";
export const CLINIC_SLUGS = ["victoria", "lamalem", "florida", "physio-bouskoura"] as const;

export type TreatmentIconName =
  | "implant"
  | "aligners"
  | "sparkles"
  | "shield-check"
  | "baby"
  | "siren"
  | "activity"
  | "hand-heart"
  | "bone"
  | "waves"
  | "wind"
  | "zap";

export interface TreatmentItem {
  id: string;
  intent: Exclude<CareIntentId, "all">;
  icon: TreatmentIconName;
  titleFr: string;
  titleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  tagFr: string;
  tagAr: string;
  durationFr: string;
  durationAr: string;
  comfortNoteFr: string;
  comfortNoteAr: string;
}

export interface ClinicProfile {
  slug: string;
  category: ClinicCategory;
  name: string;
  nameAr: string;
  doctorName: string;
  doctorNameAr: string;
  specialtyFr: string;
  specialtyAr: string;
  taglineFr: string;
  taglineAr: string;
  neighborhood: string;
  neighborhoodAr: string;
  city: string;
  cityAr: string;
  address: string;
  addressAr: string;
  phoneDisplay: string;
  whatsappIntl: string;
  rating: number | null;
  reviewCount: number | null;
  hoursFr: string;
  hoursAr: string;
  saturdayHoursFr: string;
  saturdayHoursAr: string;
  accentColor: string;
  accentSoft: string;
  heroImage: string;
  heroVideo: string;
  heroImageAltFr: string;
  heroImageAltAr: string;
  mapEmbedQuery: string;
  treatments: TreatmentItem[];
}

const DENTAL_TREATMENTS: TreatmentItem[] = [
  {
    id: "implantologie",
    intent: "aesthetic",
    icon: "implant",
    titleFr: "Implantologie & Prothèses",
    titleAr: "زراعة الأسنان والتركيبات الثابتة",
    descriptionFr:
      "Implants en titane biocompatibles, couronnes céramiques et réhabilitation complète avec imagerie numérique.",
    descriptionAr:
      "غرسات طبية عالية الدقة وتيجان خزفية متوافقة حيوياً لاستعادة وظيفة وجمال الابتسامة بشكل طبيعي.",
    tagFr: "Chirurgie guidée 3D",
    tagAr: "تخطيط رقمي ثلاثي الأبعاد",
    durationFr: "45 à 60 min (bilan 3D)",
    durationAr: "45 إلى 60 دقيقة (تقييم ثلاثي الأبعاد)",
    comfortNoteFr: "Anesthésie locale douce & guidage 3D",
    comfortNoteAr: "تخدير موضعي لطيف وتخطيط ثلاثي الأبعاد",
  },
  {
    id: "orthodontie",
    intent: "aesthetic",
    icon: "aligners",
    titleFr: "Orthodontie & Aligneurs Invisibles",
    titleAr: "تقويم الأسنان والشفاف",
    descriptionFr:
      "Aligneurs transparents sur mesure et orthodontie discrète pour adultes et adolescents, sans inconfort.",
    descriptionAr:
      "تقويم شفاف مخصص ومريح للبالغين والمراهقين لنتائج متناسقة دون التأثير على المظهر اليومي.",
    tagFr: "Sur mesure",
    tagAr: "مخصص حسب الحالة",
    durationFr: "30 à 45 min",
    durationAr: "30 إلى 45 دقيقة",
    comfortNoteFr: "Empreinte optique sans pâte",
    comfortNoteAr: "أخذ المقاسات بالمسح الرقمي دون إزعاج",
  },
  {
    id: "esthetique",
    intent: "aesthetic",
    icon: "sparkles",
    titleFr: "Blanchiment & Esthétique du Sourire",
    titleAr: "تبييض الأسنان وتجميل الابتسامة",
    descriptionFr:
      "Blanchiment professionnel au fauteuil, facettes céramiques ultra-fines et harmonisation naturelle du sourire.",
    descriptionAr:
      "تبييض احترافي بالعيادة وقشور خزفية رقيقة تمنحك إشراقة طبيعية وآمنة على مينا الأسنان.",
    tagFr: "Soin esthétique",
    tagAr: "عناية تجميلية",
    durationFr: "45 à 60 min",
    durationAr: "45 إلى 60 دقيقة",
    comfortNoteFr: "Protection gingivale & sensibilité maîtrisée",
    comfortNoteAr: "حماية اللثة مع تقليل الحساسية",
  },
  {
    id: "conservateurs",
    intent: "prevention",
    icon: "shield-check",
    titleFr: "Soins Conservateurs & Détartrage",
    titleAr: "علاج التسوس وإزالة الجير",
    descriptionFr:
      "Détartrage ultrasonique doux, traitement des caries sans douleur et prévention parodontale complète.",
    descriptionAr:
      "تنظيف لطيف بالموجات فوق الصوتية وعلاج التسوس واللثة بأحدث التقنيات وبدون ألم.",
    tagFr: "Prévention",
    tagAr: "وقاية وعلاج",
    durationFr: "30 à 45 min",
    durationAr: "30 إلى 45 دقيقة",
    comfortNoteFr: "Ultrasons doux & anesthésie indolore si besoin",
    comfortNoteAr: "تنظيف لطيف بالموجات وتخدير مريح عند الحاجة",
  },
  {
    id: "pedodontie",
    intent: "prevention",
    icon: "baby",
    titleFr: "Pédodontie (Soins Enfants)",
    titleAr: "طب أسنان الأطفال",
    descriptionFr:
      "Accueil bienveillant et rassurant pour les enfants : scellement de sillons, suivi de croissance et prévention.",
    descriptionAr:
      "رعاية مخصصة ولطيفة للأطفال مع متابعة نمو الأسنان وحمايتها من التسوس في جو مطمئن.",
    tagFr: "Approche douce",
    tagAr: "رعاية لطيفة",
    durationFr: "30 min",
    durationAr: "30 دقيقة",
    comfortNoteFr: "Rythme adapté à l'enfant, zéro stress",
    comfortNoteAr: "وتيرة هادئة ومطمئنة تناسب الطفل",
  },
  {
    id: "urgences",
    intent: "urgent",
    icon: "siren",
    titleFr: "Urgences Dentaires",
    titleAr: "طوارئ طب الأسنان",
    descriptionFr:
      "Prise en charge rapide le jour même : douleur aiguë, dent fracturée, abcès ou descellement de prothèse.",
    descriptionAr:
      "استقبال سريع في نفس اليوم لحالات الألم الحاد، الكسور أو التهابات اللثة الطارئة.",
    tagFr: "Créneaux prioritaires",
    tagAr: "مواعيد مستعجلة",
    durationFr: "20 à 40 min",
    durationAr: "20 إلى 40 دقيقة",
    comfortNoteFr: "Soulagement immédiat le jour même",
    comfortNoteAr: "تخفيف فوري للألم في نفس اليوم",
  },
];

const PHYSIO_TREATMENTS: TreatmentItem[] = [
  {
    id: "reeducation-orthopedique",
    intent: "prevention",
    icon: "bone",
    titleFr: "Rééducation Fonctionnelle & Orthopédique",
    titleAr: "التأهيل الحركي وتقويم العظام",
    descriptionFr:
      "Prise en charge post-fracture, entorses, lombalgies, cervicalgies et récupération après chirurgie articulaire.",
    descriptionAr:
      "إعادة التأهيل بعد الكسور، التواء المفاصل، آلام الظهر والرقبة وما بعد العمليات الجراحية.",
    tagFr: "Bilan personnalisé",
    tagAr: "تقييم فردي",
    durationFr: "45 min",
    durationAr: "45 دقيقة",
    comfortNoteFr: "Progression respectant le seuil de douleur",
    comfortNoteAr: "تدرج علاجي يحترم قدرة الجسم دون إرهاق",
  },
  {
    id: "kinesitherapie-sport",
    intent: "aesthetic",
    icon: "activity",
    titleFr: "Kinésithérapie du Sport",
    titleAr: "الترويض الطبي الرياضي",
    descriptionFr:
      "Récupération musculaire, tendinopathies, lésions ligamentaires et protocole de reprise sportive sécurisée.",
    descriptionAr:
      "علاج إصابات الملاعب والأوتار والعضلات مع برنامج تدريجي للعودة الآمنة للنشاط الرياضي.",
    tagFr: "Performance & Récupération",
    tagAr: "استشفاء رياضي",
    durationFr: "45 à 60 min",
    durationAr: "45 إلى 60 دقيقة",
    comfortNoteFr: "Bilan musculaire & reprise sécurisée",
    comfortNoteAr: "تقييم عضلي وبرنامج عودة آمنة للرياضة",
  },
  {
    id: "therapie-manuelle",
    intent: "urgent",
    icon: "hand-heart",
    titleFr: "Thérapie Manuelle & Posturologie",
    titleAr: "العلاج اليدوي وتصحيح القوام",
    descriptionFr:
      "Mobilisations articulaires douces, relâchement myofascial et correction des déséquilibres posturaux.",
    descriptionAr:
      "تقنيات علاج يدوي دقيقة لتخفيف التصلب العضلي وتصحيح اختلالات العمود الفقري والمفاصل.",
    tagFr: "Prise en charge manuelle",
    tagAr: "علاج يدوي",
    durationFr: "45 min",
    durationAr: "45 دقيقة",
    comfortNoteFr: "Gestes précis sans manipulation brusque",
    comfortNoteAr: "حركات علاجية دقيقة ولطيفة دون شد مفاجئ",
  },
  {
    id: "drainage-postop",
    intent: "prevention",
    icon: "waves",
    titleFr: "Drainage Lymphatique & Post-Opératoire",
    titleAr: "التصريف اللمفاوي وما بعد الجراحة",
    descriptionFr:
      "Traitement des œdèmes, amélioration de la circulation veino-lymphatique et récupération post-opératoire.",
    descriptionAr:
      "تخفيف التورم واحتباس السوائل وتحسين الدورة اللمفاوية بعد الجراحة أو الإصابات.",
    tagFr: "Soin ciblé",
    tagAr: "عناية متخصصة",
    durationFr: "45 min",
    durationAr: "45 دقيقة",
    comfortNoteFr: "Toucher léger & confort circulatoire",
    comfortNoteAr: "لمسات خفيفة ومريحة لتنشيط التصريف",
  },
  {
    id: "kinesitherapie-respiratoire",
    intent: "urgent",
    icon: "wind",
    titleFr: "Kinésithérapie Respiratoire & Pédiatrique",
    titleAr: "الترويض التنفسي وللأطفال",
    descriptionFr:
      "Désencombrement bronchique doux pour nourrissons et adultes, rééducation respiratoire encadrée.",
    descriptionAr:
      "جلسات آمنة لتنقية الشعب الهوائية للرضع والأطفال والبالغين وتحسين القدرة التنفسية.",
    tagFr: "Nourrissons & Adultes",
    tagAr: "للأطفال والبالغين",
    durationFr: "30 min",
    durationAr: "30 دقيقة",
    comfortNoteFr: "Techniques douces adaptées aux nourrissons",
    comfortNoteAr: "تقنيات لطيفة وآمنة تناسب الرضع والأطفال",
  },
  {
    id: "physiotherapie-antalgique",
    intent: "urgent",
    icon: "zap",
    titleFr: "Physiothérapie Antalgique & Ondes de Choc",
    titleAr: "العلاج الفيزيائي لتخفيف الألم",
    descriptionFr:
      "Ultrasons, électrothérapie antalgique, thermothérapie et soulagement ciblé des douleurs chroniques.",
    descriptionAr:
      "أجهزة طبية حديثة لتهدئة الآلام الحادة والمزمنة وتحفيز شفاء الأنسجة والعضلات.",
    tagFr: "Technologie médicale",
    tagAr: "تجهيزات حديثة",
    durationFr: "30 à 45 min",
    durationAr: "30 إلى 45 دقيقة",
    comfortNoteFr: "Intensité réglée selon votre ressenti",
    comfortNoteAr: "ضبط شدة الجهاز حسب راحتكم الفردية",
  },
];

export const CLINIC_PROFILES: Record<string, ClinicProfile> = {
  victoria: {
    slug: "victoria",
    category: "dental",
    name: "Centre Dentaire Victoria",
    nameAr: "مركز فيكتوريا لطب الأسنان",
    doctorName: "Dr. Salma Echlaihi",
    doctorNameAr: "د. سلمى الشليحي",
    specialtyFr: "Chirurgien-Dentiste • Implantologie & Esthétique",
    specialtyAr: "طبيبة جراحة الأسنان • زراعة وتجميل الأسنان",
    taglineFr:
      "Des soins dentaires de précision dans un cadre apaisant, au cœur de la Zone Victoria à Bouskoura.",
    taglineAr:
      "عناية متكاملة ودقيقة بصحة وجمال أسنانكم في بيئة عصرية ومطمئنة بحي فيكتوريا، بوسكورة.",
    neighborhood: "Zone Victoria",
    neighborhoodAr: "منطقة فيكتوريا",
    city: "Bouskoura",
    cityAr: "بوسكورة",
    address: "Zone Victoria, Bouskoura",
    addressAr: "منطقة فيكتوريا، بوسكورة",
    phoneDisplay: "07 66 77 77 85",
    whatsappIntl: "212766777785",
    rating: 5.0,
    reviewCount: 49,
    hoursFr: "Lun – Ven : 09h00 – 19h00",
    hoursAr: "الإثنين – الجمعة : 09:00 – 19:00",
    saturdayHoursFr: "Samedi : 09h00 – 14h00",
    saturdayHoursAr: "السبت : 09:00 – 14:00",
    accentColor: "#0D9488",
    accentSoft: "#F0FDFA",
    heroImage: "/media/dental-hero.jpg",
    heroVideo: "/media/dental-reel.mp4",
    heroImageAltFr:
      "Salle de soins moderne et lumineuse au Centre Dentaire Victoria à Bouskoura",
    heroImageAltAr: "قاعة علاج حديثة ومجهزة في مركز فيكتوريا لطب الأسنان ببوسكورة",
    mapEmbedQuery: "Centre Dentaire Victoria Bouskoura Morocco",
    treatments: DENTAL_TREATMENTS,
  },
  lamalem: {
    slug: "lamalem",
    category: "dental",
    name: "Centre Dentaire Bouskoura",
    nameAr: "مركز بوسكورة لطب الأسنان",
    doctorName: "Dr. Kaoutar Lamalem",
    doctorNameAr: "د. كوثر لمعلم",
    specialtyFr: "Chirurgien-Dentiste • Soins Globaux & Prothèses",
    specialtyAr: "طبيبة جراحة الأسنان • علاجات شاملة وتركيبات",
    taglineFr:
      "Votre cabinet de confiance au Centre de Bouskoura pour une dentisterie moderne, douce et familiale.",
    taglineAr:
      "عيادتكم الموثوقة بوسط بوسكورة لعلاجات الأسنان الحديثة والرعاية الأسرية المتميزة.",
    neighborhood: "Centre Bouskoura",
    neighborhoodAr: "وسط بوسكورة",
    city: "Bouskoura",
    cityAr: "بوسكورة",
    address: "Immeuble Elite Bureau, Centre Bouskoura",
    addressAr: "عمارة إيليت بيرو، وسط بوسكورة",
    phoneDisplay: "05 22 78 21 64",
    whatsappIntl: "212522782164",
    rating: 4.7,
    reviewCount: 49,
    hoursFr: "Lun – Ven : 09h00 – 19h00",
    hoursAr: "الإثنين – الجمعة : 09:00 – 19:00",
    saturdayHoursFr: "Samedi : 09h00 – 14h00",
    saturdayHoursAr: "السبت : 09:00 – 14:00",
    accentColor: "#0F766E",
    accentSoft: "#F0FDFA",
    heroImage: "/media/pillar-lounge.jpg",
    heroVideo: "/media/dental-reel.mp4",
    heroImageAltFr:
      "Équipement dentaire de précision au Centre Dentaire Bouskoura Dr. Kaoutar Lamalem",
    heroImageAltAr: "تجهيزات طبية حديثة في مركز بوسكورة لطب الأسنان د. كوثر لمعلم",
    mapEmbedQuery: "Immeuble Elite Bureau Centre Bouskoura Morocco",
    treatments: DENTAL_TREATMENTS,
  },
  florida: {
    slug: "florida",
    category: "dental",
    name: "Cabinet Dentaire Florida",
    nameAr: "عيادة فلوريدا لطب الأسنان",
    doctorName: "Dr. Manal Elkacemi",
    doctorNameAr: "د. منال القاسمي",
    specialtyFr: "Chirurgien-Dentiste • Esthétique & Implantologie",
    specialtyAr: "طبيبة جراحة الأسنان • تجميل وزراعة الأسنان",
    taglineFr:
      "Expertise clinique et approche personnalisée à Sidi Maarouf, au service de votre santé bucco-dentaire.",
    taglineAr:
      "خبرة سريرية ورعاية شخصية في قلب سيدي معروف بالدار البيضاء لابتسامة صحية ومشرقة.",
    neighborhood: "Sidi Maarouf",
    neighborhoodAr: "سيدي معروف",
    city: "Casablanca",
    cityAr: "الدار البيضاء",
    address: "Optima Business Center 01, Bd Zoulikha Nasri, Sidi Maarouf",
    addressAr: "أوبتيما بيزنس سنتر 01، شارع زليخة الناصري، سيدي معروف",
    phoneDisplay: "06 66 60 21 90",
    whatsappIntl: "212666602190",
    rating: 5.0,
    reviewCount: 11,
    hoursFr: "Lun – Ven : 09h00 – 19h00",
    hoursAr: "الإثنين – الجمعة : 09:00 – 19:00",
    saturdayHoursFr: "Samedi : 09h00 – 14h00",
    saturdayHoursAr: "السبت : 09:00 – 14:00",
    accentColor: "#0D9488",
    accentSoft: "#F0FDFA",
    heroImage: "/media/dental-hero.jpg",
    heroVideo: "/media/dental-reel.mp4",
    heroImageAltFr:
      "Fauteuil et instrumentation stérile au Cabinet Dentaire Florida à Sidi Maarouf",
    heroImageAltAr: "عيادة فلوريدا لطب الأسنان في سيدي معروف الدار البيضاء",
    mapEmbedQuery: "Optima Business Center Bd Zoulikha Nasri Sidi Maarouf Casablanca",
    treatments: DENTAL_TREATMENTS,
  },
  "physio-bouskoura": {
    slug: "physio-bouskoura",
    category: "physio",
    name: "Centre Noussaiba de Kinésithérapie",
    nameAr: "مركز نسيبة للترويض الطبي",
    doctorName: "Kinésithérapie & Rééducation",
    doctorNameAr: "أخصائيو الترويض الطبي وإعادة التأهيل",
    specialtyFr: "Kinésithérapie • Rééducation & Thérapie Manuelle",
    specialtyAr: "الترويض الطبي • إعادة التأهيل والعلاج اليدوي",
    taglineFr:
      "Retrouvez mobilité et confort durable grâce à des protocoles de rééducation sur mesure à Bouskoura.",
    taglineAr:
      "استعيدوا حركتكم وراحتكم الجسدية عبر برامج تأهيل طبي مخصصة بأحدث التقنيات في بوسكورة.",
    neighborhood: "Centre Bouskoura",
    neighborhoodAr: "بوسكورة",
    city: "Bouskoura",
    cityAr: "بوسكورة",
    address: "Capital Center Immeuble A, Bouskoura",
    addressAr: "كابيتال سنتر عمارة A، بوسكورة",
    phoneDisplay: "07 70 96 58 26",
    whatsappIntl: "212770965826",
    rating: null,
    reviewCount: null,
    hoursFr: "Lun – Ven : 09h00 – 19h00",
    hoursAr: "الإثنين – الجمعة : 09:00 – 19:00",
    saturdayHoursFr: "Samedi : 09h00 – 14h00",
    saturdayHoursAr: "السبت : 09:00 – 14:00",
    accentColor: "#059669",
    accentSoft: "#ECFDF5",
    heroImage: "/media/physio-hero.jpg",
    heroVideo: "/media/physio-reel.mp4",
    heroImageAltFr:
      "Espace de kinésithérapie et rééducation au Centre Noussaiba à Bouskoura",
    heroImageAltAr: "مركز نسيبة للترويض الطبي وإعادة التأهيل ببوسكورة",
    mapEmbedQuery: "Capital Center Bouskoura Morocco",
    treatments: PHYSIO_TREATMENTS,
  },
};

export const DEFAULT_CLINIC_SLUG = "victoria";

export function getClinicBySlug(slug?: string | string[] | null): ClinicProfile {
  if (typeof slug === "string") {
    const normalized = slug.trim().toLowerCase();
    if (normalized in CLINIC_PROFILES) {
      return CLINIC_PROFILES[normalized];
    }
  }
  return CLINIC_PROFILES[DEFAULT_CLINIC_SLUG];
}
