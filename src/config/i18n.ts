import type { CareIntentId, ClinicCategory } from "./clinics";

export type Locale = "fr" | "ar";
export type DayOption = "today" | "tomorrow" | "week";
export type SlotOption = "morning" | "afternoon";

export interface Dictionary {
  statusOpenLabel: string;
  nav: {
    treatments: string;
    standards: string;
    booking: string;
    location: string;
    ctaWhatsapp: string;
  };
  hero: {
    verifiedReviewsSuffix: string;
    approvedCenterBadge: string;
    primaryCta: string;
    secondaryCall: string;
    cardStatusLabel: string;
    cardInstantReply: string;
    cardMutuelleNote: string;
  };
  treatmentsSection: {
    eyebrow: string;
    titleDental: string;
    titlePhysio: string;
    subtitleDental: string;
    subtitlePhysio: string;
    cardCta: string;
  };
  triageSection: {
    eyebrow: string;
    titleDental: string;
    titlePhysio: string;
    subtitleDental: string;
    subtitlePhysio: string;
    intentsDental: Record<CareIntentId, string>;
    intentsPhysio: Record<CareIntentId, string>;
    coverageBadge: string;
    selectCta: string;
  };
  reassuranceSection: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string; badge: string }>;
  };
  conciergeDock: {
    status: string;
    prompt: string;
    cta: string;
    closeLabel: string;
  };
  standardsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillarsDental: Array<{ title: string; description: string }>;
    pillarsPhysio: Array<{ title: string; description: string }>;
  };
  bookingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    treatmentLabel: string;
    dayLabel: string;
    days: Record<DayOption, string>;
    slotLabel: string;
    slots: Record<SlotOption, string>;
    nameLabel: string;
    namePlaceholder: string;
    previewLabel: string;
    submitCta: string;
    reassurance: string;
  };
  locationSection: {
    eyebrow: string;
    title: string;
    hoursHeading: string;
    addressHeading: string;
    phoneHeading: string;
    directionsCta: string;
    mapTitlePrefix: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
  };
  agencyBanner: {
    text: string;
    closeLabel: string;
  };
  footer: {
    rightsPrefix: string;
    demoNote: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  fr: {
    statusOpenLabel: "Ouvert aujourd'hui",
    nav: {
      treatments: "Soins",
      standards: "Normes & Hygiène",
      booking: "Rendez-vous",
      location: "Accès",
      ctaWhatsapp: "Prendre RDV",
    },
    hero: {
      verifiedReviewsSuffix: "avis vérifiés Google",
      approvedCenterBadge: "Cabinet Agréé • Prise en charge sur rendez-vous",
      primaryCta: "Prendre Rendez-vous sur WhatsApp",
      secondaryCall: "Appeler le cabinet",
      cardStatusLabel: "Réponse rapide",
      cardInstantReply: "Confirmation WhatsApp directe avec le secrétariat",
      cardMutuelleNote: "CNOPS, AMO & Mutuelles acceptées",
    },
    treatmentsSection: {
      eyebrow: "Nos spécialités",
      titleDental: "Des soins dentaires complets et maîtrisés",
      titlePhysio: "Protocoles de rééducation et soins ciblés",
      subtitleDental:
        "Sélectionnez un soin pour pré-remplir votre demande de tarif ou de rendez-vous en un clic.",
      subtitlePhysio:
        "Sélectionnez votre besoin pour préparer votre demande de bilan ou de séance sur WhatsApp.",
      cardCta: "Demander un tarif / RDV",
    },
    triageSection: {
      eyebrow: "Orientation rapide",
      titleDental: "Quel soin correspond à votre besoin ?",
      titlePhysio: "Quel accompagnement recherchez-vous ?",
      subtitleDental:
        "Filtrez selon votre priorité du moment pour trouver la consultation adaptée et connaître le déroulement.",
      subtitlePhysio:
        "Sélectionnez votre objectif pour identifier le protocole adapté et préparer votre séance.",
      intentsDental: {
        all: "Tous les soins",
        urgent: "Urgence & Douleur",
        prevention: "Contrôle & Prévention",
        aesthetic: "Esthétique & Implants",
      },
      intentsPhysio: {
        all: "Toutes les séances",
        urgent: "Douleur & Soulagement",
        prevention: "Rééducation & Suivi",
        aesthetic: "Sport & Mobilité",
      },
      coverageBadge: "Feuille de soins CNOPS / AMO incluse",
      selectCta: "Choisir ce soin",
    },
    reassuranceSection: {
      title: "Votre sérénité avant, pendant et après le soin",
      subtitle:
        "Trois engagements concrets pour lever toute appréhension dès votre arrivée au cabinet.",
      items: [
        {
          title: "Protocole doux et sans douleur",
          description:
            "Anesthésie progressive, gestes mesurés et pauses à votre écoute à chaque étape de la séance.",
          badge: "Confort patient",
        },
        {
          title: "Devis clair annoncé à l'avance",
          description:
            "Chaque plan de traitement et son tarif sont expliqués en toute transparence avant de démarrer.",
          badge: "Zéro surprise",
        },
        {
          title: "Dossiers CNOPS, AMO & Mutuelles",
          description:
            "Feuilles de soins, bilans et justificatifs préparés avec soin pour faciliter vos remboursements.",
          badge: "Prise en charge",
        },
      ],
    },
    conciergeDock: {
      status: "Accueil disponible",
      prompt: "Une question sur un soin ou un créneau ?",
      cta: "Écrire sur WhatsApp",
      closeLabel: "Réduire l'assistant d'accueil",
    },
    standardsSection: {
      eyebrow: "Confiance & Qualité Clinique",
      title: "Des standards d'hygiène et d'équipement sans compromis",
      subtitle:
        "Chaque consultation repose sur une écoute attentive, des protocoles stricts et des équipements modernes.",
      pillarsDental: [
        {
          title: "Équipement Numérique 3D",
          description:
            "Radiographie numérique basse dose et planification précise pour des diagnostics fiables et des soins plus confortables.",
        },
        {
          title: "Stérilisation Normes Européennes",
          description:
            "Chaîne de stérilisation tracée par autoclave Classe B et instrumentation sous sachets scellés pour chaque patient.",
        },
        {
          title: "Prise en Charge Mutuelles & CNOPS/AMO",
          description:
            "Établissement systématique des feuilles de soins et devis clairs pour faciliter vos remboursements CNOPS, AMO et mutuelles.",
        },
      ],
      pillarsPhysio: [
        {
          title: "Plateau Technique Moderne",
          description:
            "Équipements d'électrothérapie, ultrasons et rééducation active adaptés à chaque pathologie musculaire ou articulaire.",
        },
        {
          title: "Protocoles d'Hygiène Stricts",
          description:
            "Désinfection systématique des tables et équipements entre chaque séance avec linge individuel à usage unique.",
        },
        {
          title: "Prise en Charge Mutuelles & CNOPS/AMO",
          description:
            "Dossiers de prise en charge, bilans kinésithérapiques et factures conformes pour vos remboursements CNOPS, AMO et assurances.",
        },
      ],
    },
    bookingSection: {
      eyebrow: "Prise de rendez-vous instantanée",
      title: "Préparez votre rendez-vous sur WhatsApp",
      subtitle:
        "Choisissez votre soin et votre créneau préféré : votre message est prêt à être envoyé directement au secrétariat.",
      treatmentLabel: "Soin souhaité",
      dayLabel: "Jour souhaité",
      days: {
        today: "Aujourd'hui",
        tomorrow: "Demain",
        week: "Cette semaine",
      },
      slotLabel: "Créneau horaire",
      slots: {
        morning: "Matin 9h–13h",
        afternoon: "Après-midi 14h–19h",
      },
      nameLabel: "Nom du patient",
      namePlaceholder: "Ex. Youssef Benali",
      previewLabel: "Aperçu du message WhatsApp",
      submitCta: "Envoyer ma demande sur WhatsApp",
      reassurance: "Sans engagement • Réponse rapide du secrétariat",
    },
    locationSection: {
      eyebrow: "Horaires & Accès",
      title: "Visiter le cabinet",
      hoursHeading: "Horaires d'ouverture",
      addressHeading: "Adresse du cabinet",
      phoneHeading: "Téléphone & WhatsApp",
      directionsCta: "Itinéraire Google Maps",
      mapTitlePrefix: "Plan d'accès",
    },
    mobileBar: {
      call: "Appeler",
      whatsapp: "WhatsApp RDV",
    },
    agencyBanner: {
      text: "Maquette interactive réalisée par Hamza Rafik • Web & Digital Maroc",
      closeLabel: "Fermer l'aperçu agence",
    },
    footer: {
      rightsPrefix: "Tous droits réservés",
      demoNote: "Expérience patient bilingue FR / AR • Prise de RDV WhatsApp",
    },
  },
  ar: {
    statusOpenLabel: "مفتوح اليوم",
    nav: {
      treatments: "العلاجات",
      standards: "الجودة والتعقيم",
      booking: "حجز موعد",
      location: "الموقع",
      ctaWhatsapp: "احجز موعدك",
    },
    hero: {
      verifiedReviewsSuffix: "تقييم موثق على جوجل",
      approvedCenterBadge: "مركز معتمد • استقبال حسب الموعد",
      primaryCta: "احجز موعدك عبر واتساب",
      secondaryCall: "اتصل بالعيادة",
      cardStatusLabel: "استجابة سريعة",
      cardInstantReply: "تأكيد فوري للموعد عبر واتساب مع الاستقبال",
      cardMutuelleNote: "قبول ملفات CNOPS، AMO والتأمينات التكميلية",
    },
    treatmentsSection: {
      eyebrow: "التخصصات والعلاجات",
      titleDental: "علاجات متكاملة لطب وتجميل الأسنان",
      titlePhysio: "برامج متخصصة للترويض الطبي وإعادة التأهيل",
      subtitleDental:
        "اختر العلاج المطلوب لتعبئة طلب التسعيرة أو الموعد تلقائياً بنقرة واحدة.",
      subtitlePhysio:
        "اختر الخدمة المناسبة لتجهيز طلب التقييم أو الحصة مباشرة عبر واتساب.",
      cardCta: "طلب تسعيرة / موعد",
    },
    triageSection: {
      eyebrow: "توجيه سريع",
      titleDental: "ما هي أولويتكم الصحية اليوم؟",
      titlePhysio: "ما نوع الرعاية التي تحتاجونها؟",
      subtitleDental:
        "صفّوا العلاجات حسب احتياجكم الحالي للتعرف على مدة الجلسة وطريقة العناية قبل الحجز.",
      subtitlePhysio:
        "حددوا هدفكم العلاجي لاختيار البرنامج المناسب وتجهيز موعدكم بسهولة.",
      intentsDental: {
        all: "جميع العلاجات",
        urgent: "حالات مستعجلة وألم",
        prevention: "فحص ووقاية",
        aesthetic: "تجميل وزراعة",
      },
      intentsPhysio: {
        all: "جميع الحصص",
        urgent: "تخفيف الألم الحاد",
        prevention: "تأهيل ومتابعة",
        aesthetic: "رياضة وحركية",
      },
      coverageBadge: "إعداد ملفات CNOPS و AMO مشمول",
      selectCta: "اختيار هذا العلاج",
    },
    reassuranceSection: {
      title: "راحتكم واطمئنانكم في كل مرحلة من العلاج",
      subtitle:
        "ثلاثة التزامات واضحة تضمن لكم تجربة علاجية هادئة وشفافة منذ اللحظة الأولى.",
      items: [
        {
          title: "بروتوكول لطيف وبدون ألم",
          description:
            "تخدير تدريجي، عناية هادئة واحترام تام لإحساسكم طوال مدة الجلسة.",
          badge: "راحة المريض",
        },
        {
          title: "تسعيرة واضحة قبل بدء العلاج",
          description:
            "شرح مفصل لخطة العلاج والتكلفة بكل شفافية قبل الشروع في أي إجراء.",
          badge: "وضوح تام",
        },
        {
          title: "ملفات CNOPS و AMO والتعاضديات",
          description:
            "إعداد أوراق العلاج والفواتير المطابقة لتسهيل مسطرة التعويض لدى تأمينكم.",
          badge: "تسهيل التعويض",
        },
      ],
    },
    conciergeDock: {
      status: "الاستقبال متاح الآن",
      prompt: "هل لديكم استفسار حول علاج أو موعد؟",
      cta: "راسلونا على واتساب",
      closeLabel: "إخفاء شريط الاستقبال",
    },
    standardsSection: {
      eyebrow: "معايير الثقة والجودة الطبية",
      title: "تجهيزات حديثة ومعايير تعقيم صارمة لراحتكم",
      subtitle:
        "نحرص في كل استشارة على التشخيص الدقيق، النظافة التامة والشفافية الكاملة مع المريض.",
      pillarsDental: [
        {
          title: "تجهيزات رقمية ثلاثية الأبعاد",
          description:
            "تصوير أشعة رقمي منخفض الإشعاع وتشخيص دقيق لضمان علاجات مريحة ونتائج مضمونة.",
        },
        {
          title: "تعقيم وفق المعايير الأوروبية",
          description:
            "سلسلة تعقيم متكاملة بأجهزة الأوتوكلاف من الفئة B وأدوات معقمة ومغلفة لكل مريض على حدة.",
        },
        {
          title: "تسهيل ملفات CNOPS و AMO والتأمينات",
          description:
            "إعداد أوراق العلاج والتقارير الطبية الواضحة لتسهيل استرجاع مصاريف التعاضديات والتأمين.",
        },
      ],
      pillarsPhysio: [
        {
          title: "تجهيزات طبية حديثة",
          description:
            "أحدث أجهزة العلاج الفيزيائي، الموجات فوق الصوتية وبرامج الترويض الحركي المخصصة لكل حالة.",
        },
        {
          title: "بروتوكولات نظافة وسلامة صارمة",
          description:
            "تعقيم شامل للأسرة والأجهزة بين كل حصة مع استعمال مستلزمات فردية ونظيفة.",
        },
        {
          title: "تسهيل ملفات CNOPS و AMO والتأمينات",
          description:
            "توفير ملفات التعويض والفواتير المطابقة لتسهيل الاسترجاع لدى الصناديق والتأمينات.",
        },
      ],
    },
    bookingSection: {
      eyebrow: "حجز موعد فوري",
      title: "جهّز موعدك عبر واتساب في ثوانٍ",
      subtitle:
        "حدد نوع العلاج والفترة المناسبة لك، وسنجهز رسالة واضحة لإرسالها مباشرة إلى استقبال العيادة.",
      treatmentLabel: "العلاج المطلوب",
      dayLabel: "اليوم المفضل",
      days: {
        today: "اليوم",
        tomorrow: "غداً",
        week: "هذا الأسبوع",
      },
      slotLabel: "الفترة الزمنية",
      slots: {
        morning: "صباحاً 9:00 – 13:00",
        afternoon: "مساءً 14:00 – 19:00",
      },
      nameLabel: "اسم المريض",
      namePlaceholder: "مثال: يوسف بنعلي",
      previewLabel: "معاينة رسالة واتساب",
      submitCta: "إرسال الطلب عبر واتساب",
      reassurance: "دون التزام مسبق • رد سريع من الاستقبال",
    },
    locationSection: {
      eyebrow: "أوقات العمل والموقع",
      title: "زيارة العيادة",
      hoursHeading: "أوقات العمل",
      addressHeading: "عنوان العيادة",
      phoneHeading: "الهاتف والواتساب",
      directionsCta: "فتح الموقع في خرائط جوجل",
      mapTitlePrefix: "خريطة الوصول إلى",
    },
    mobileBar: {
      call: "اتصل الآن",
      whatsapp: "موعد واتساب",
    },
    agencyBanner: {
      text: "نموذج تفاعلي من تصميم حمزة رفيق • حلول الويب والرقمنة بالمغرب",
      closeLabel: "إغلاق شريط العرض",
    },
    footer: {
      rightsPrefix: "جميع الحقوق محفوظة",
      demoNote: "واجهة مزدوجة اللغة فرنسية / عربية • حجز مباشر عبر واتساب",
    },
  },
};

export function getPillars(locale: Locale, category: ClinicCategory) {
  const dict = DICTIONARIES[locale];
  return category === "physio"
    ? dict.standardsSection.pillarsPhysio
    : dict.standardsSection.pillarsDental;
}

export function buildWhatsAppBookingUrl(params: {
  whatsappIntl: string;
  clinicName: string;
  clinicNameAr: string;
  locale: Locale;
  treatmentTitle: string;
  dayLabel: string;
  slotLabel: string;
  patientName: string;
}): string {
  const cleanName = params.patientName.trim();
  const message =
    params.locale === "ar"
      ? [
          `السلام عليكم ${params.clinicNameAr}،`,
          cleanName ? `الاسم: ${cleanName}` : null,
          `العلاج المطلوب: ${params.treatmentTitle}`,
          `اليوم المفضل: ${params.dayLabel}`,
          `الفترة الزمنية: ${params.slotLabel}`,
          `أرغب في تأكيد موعد أو معرفة التسعيرة. شكراً لكم.`,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Bonjour ${params.clinicName},`,
          cleanName ? `Patient : ${cleanName}` : null,
          `Soin souhaité : ${params.treatmentTitle}`,
          `Jour souhaité : ${params.dayLabel}`,
          `Créneau préféré : ${params.slotLabel}`,
          `Merci de me confirmer la disponibilité ou le tarif.`,
        ]
          .filter(Boolean)
          .join("\n");

  return `https://wa.me/${params.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppPreviewText(params: {
  clinicName: string;
  clinicNameAr: string;
  locale: Locale;
  treatmentTitle: string;
  dayLabel: string;
  slotLabel: string;
  patientName: string;
}): string {
  const cleanName = params.patientName.trim();
  if (params.locale === "ar") {
    return [
      `السلام عليكم ${params.clinicNameAr}،`,
      `الاسم: ${cleanName || "—"}`,
      `العلاج المطلوب: ${params.treatmentTitle}`,
      `اليوم المفضل: ${params.dayLabel}`,
      `الفترة الزمنية: ${params.slotLabel}`,
      `أرغب في تأكيد موعد أو معرفة التسعيرة. شكراً لكم.`,
    ].join("\n");
  }
  return [
    `Bonjour ${params.clinicName},`,
    `Patient : ${cleanName || "—"}`,
    `Soin souhaité : ${params.treatmentTitle}`,
    `Jour souhaité : ${params.dayLabel}`,
    `Créneau préféré : ${params.slotLabel}`,
    `Merci de me confirmer la disponibilité ou le tarif.`,
  ].join("\n");
}
