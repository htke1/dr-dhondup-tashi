export type Language = "en" | "bo";

export interface Translations {
  // Navigation
  nav: {
    home: string;
    consultFor: string;
    about: string;
    howItWorks: string;
    pricing: string;
    bookAppointment: string;
    financialSupport: string;
  };

  // Hero Section
  hero: {
    doctorName: string;
    awardEyebrow: string;
    credentials: string;
    tagline: string;
    bookCta: string;
    freeConsultCta: string;
    viewExpertise: string;
    timingBadge: string;
    durationBadge: string;
    videoBadge: string;
    trustNote: string;
    aboutDocBtn: string;
  };

  // How it works
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };

  // Consult For
  consultFor: {
    title: string;
    subtitle: string;
    areas: {
      title: string;
      category: string;
      description: string;
    }[];
  };

  // About Doctor
  about: {
    eyebrow: string;
    title: string;
    role: string;
    bioParagraph1: string;
    bioParagraph2: string;
    bioParagraph3: string;
    bioParagraph4: string;
    badge1Title: string;
    badge1Subtitle: string;
    badge2Title: string;
    badge2Subtitle: string;
    credentialsList: string[];
  };

  // Pricing & Info
  pricing: {
    title: string;
    subtitle: string;
    feeLabel: string;
    feeValue: string;
    durationLabel: string;
    durationValue: string;
    languageLabel: string;
    languageValue: string;
    hoursLabel: string;
    hoursValue: string;
    policyTitle: string;
    policyDesc: string;
  };

  // Community Care / Financial Aid
  communityCare: {
    title: string;
    badge: string;
    desc: string;
    cta: string;
    hint: string;
  };

  // Booking Page
  booking: {
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    fullName: string;
    mobile: string;
    mobileHint: string;
    email: string;
    emailHint: string;
    age: string;
    language: string;
    symptoms: string;
    symptomsPlaceholder: string;
    financialSupportBannerTitle: string;
    financialSupportBannerDesc: string;
    financialSupportActiveBadge: string;
    applyFinancialSupportBtn: string;
    removeFinancialSupportBtn: string;
    standardFee: string;
    totalPayable: string;
    freeWaiver: string;
    confirmFreeBtn: string;
    proceedPayBtn: string;
    confirmedTitle: string;
    confirmedDesc: string;
    joinMeetBtn: string;
    bookingRefLabel: string;
    dateLabel: string;
    timeLabel: string;
  };

  // Footer
  footer: {
    doctorName: string;
    bioLine1: string;
    bioLine2: string;
    quickLinks: string;
    consultationHours: string;
    dailyTiming: string;
    rights: string;
    kmcNote: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      consultFor: "Consult For",
      about: "About Dr. Tashi",
      howItWorks: "How It Works",
      pricing: "Pricing & Details",
      bookAppointment: "Book Appointment",
      financialSupport: "Financial Support (₹0)",
    },
    hero: {
      doctorName: "Dr. Dhondup Tashi",
      awardEyebrow: "Award-winning physician with 21+ years of experience",
      credentials: "Family Physician · Clinical Sonologist · Chief Medical Officer · Community Health Advocate",
      tagline: "Dedicated online consultation for Tibetan, Ladakhi, Lahaul-Spiti and Monpa communities.",
      bookCta: "Book a Consultation",
      freeConsultCta: "🤝 Free Consultation (Financially Challenged & Poor)",
      viewExpertise: "View Clinical Expertise →",
      timingBadge: "Daily 6:30 PM – 8:30 PM IST",
      durationBadge: "20 minutes",
      videoBadge: "Live Video via Google Meet",
      trustNote: "Secure Payment · Instant Google Meet Link · WhatsApp & Email Confirmation",
      aboutDocBtn: "About the Doctor",
    },
    howItWorks: {
      title: "How Online Consultation Works",
      subtitle: "Simple, secure, and accessible medical care from the comfort of your home in 3 clear steps",
      step1Title: "Choose your date & time",
      step1Desc: "Select an available 20-minute evening slot up to 14 days in advance. Appointments run daily from 6:30 PM to 8:30 PM IST.",
      step2Title: "Enter details & pay",
      step2Desc: "Provide your symptoms and choose your preferred language (Tibetan, English, Ladakhi, Lahaul-Spiti). Pay ₹750 via UPI QR, with 100% free consultation available for financially challenged patients.",
      step3Title: "Join your video consultation",
      step3Desc: "Receive an immediate Google Meet link via WhatsApp & Email. Join the secure video room at your scheduled time on mobile or laptop.",
    },
    consultFor: {
      title: "Consultation Areas & Medical Expertise",
      subtitle: "Comprehensive evidence-based care covering multi-system chronic illness, preventive health, and second opinions",
      areas: [
        {
          title: "General Medical & Chronic Disease Management",
          category: "Primary & Family Care",
          description: "Comprehensive medical assessments for multi-system symptoms, chronic illnesses, and ongoing health management.",
        },
        {
          title: "Full Body Check-ups & Preventive Healthcare",
          category: "Preventive Medicine",
          description: "Routine health screening, risk factor evaluation, lifestyle modifications, and proactive disease prevention.",
        },
        {
          title: "Liver Diseases & Disorders",
          category: "Hepatology",
          description: "Evaluation and management of Fatty Liver, Chronic Hepatitis B, elevated liver enzymes, and chronic hepatic conditions.",
        },
        {
          title: "Diabetes, Hypertension & Lifestyle Diseases",
          category: "Endocrinology & Cardio-metabolic",
          description: "Personalized clinical guidance for Type 2 Diabetes, high blood pressure, hyperlipidemia, and metabolic health.",
        },
        {
          title: "Gastrointestinal & Digestive Problems",
          category: "Gastroenterology",
          description: "Diagnosis and care for chronic acidity, GERD, gastritis, irritable bowel syndrome (IBS), and recurrent indigestion.",
        },
        {
          title: "Kidney Diseases & Kidney Stone Prevention",
          category: "Nephrology",
          description: "Renal health evaluation, chronic kidney disease monitoring, proteinuria review, and stone recurrence prevention.",
        },
      ],
    },
    about: {
      eyebrow: "Biography & Qualifications",
      title: "Dr. Dhondup Tashi",
      role: "Family Physician · Clinical Sonologist · Chief Medical Officer · Community Health Advocate",
      bioParagraph1: "Dr. Dhondup Tashi is a Senior Consultant Family Physician with more than 21 years of clinical experience. He serves as Chief Medical Officer at Gaden Jangtse Hospital, a charitable community hospital in Mundgod, Karnataka, India. Since 2015, he is serving as the Health Chair of RDTS and advisor to the Health Advisory Committee of the Department of Health, Central Tibetan Administration (CTA), Dharamsala.",
      bioParagraph2: "He earned his MBBS from Indira Gandhi Medical College, Shimla, and completed a Master's degree in Family Medicine with distinction at Christian Medical College (CMC), Vellore. He has also received postgraduate training in Rural Surgery and Clinical Ultrasonography and is a certified and registered Clinical Sonologist.",
      bioParagraph3: "Dr. Tashi completed advanced training in echocardiography at Taipei Veterans General Hospital (TVGH), Taiwan, where he was subsequently honoured as an International Goodwill Ambassador.",
      bioParagraph4: "A dedicated advocate for community health, Dr. Tashi led pioneering initiatives on Hepatitis B, Stomach Cancer, Diabetes, and Kidney Diseases, and helped establish the first dialysis unit in the Tibetan refugee community.",
      badge1Title: "Chief Medical Officer",
      badge1Subtitle: "Gaden Jangtse Hospital, Mundgod · 21+ Years Experience",
      badge2Title: "International Goodwill Ambassador",
      badge2Subtitle: "Taipei Veterans General Hospital (TVGH), Taiwan",
      credentialsList: [
        "MBBS — IGMC Shimla",
        "M.MED.FAMILY MEDICINE (Distinction, CMC Vellore)",
        "Certified Clinical Sonologist : PGDU ,IOUT (New Delhi)",
        "Postgraduate Rural Surgery Residency - DNB",
        "Advanced Echocardiography — TVGH Taiwan",
        "Chief Medical Officer, Gaden Jangtse Hospital",
        "Health Chair RDTS & CTA Health Advisor",
        "Dr. Chetan Bettagowda Award (Machik)",
      ],
    },
    pricing: {
      title: "Consultation Fee & Policies",
      subtitle: "Transparent, honest medical pricing with guaranteed clinical time and free community care",
      feeLabel: "Standard Consultation Fee",
      feeValue: "₹750 per session",
      durationLabel: "Session Duration",
      durationValue: "20 Minutes via Google Meet",
      languageLabel: "Consultation Languages",
      languageValue: "Tibetan, English, Ladakhi, Lahaul-Spiti",
      hoursLabel: "Clinic Hours",
      hoursValue: "Daily 6:30 PM – 8:30 PM IST (6 slots)",
      policyTitle: "Instant Confirmation & Rescheduling Policy",
      policyDesc: "Your appointment is confirmed immediately and your Google Meet room link is issued upon completion. Self-service rescheduling is permitted up to 6 hours before your slot.",
    },
    communityCare: {
      title: "Community Care & Financial Support",
      badge: "100% Free Consultation · ₹0",
      desc: "Dr. Dhondup Tashi believes medical care must be accessible to everyone regardless of economic situation. Patients facing financial hardship or unable to afford the fee are provided 100% free medical consultation (₹0).",
      cta: "Book Free Consultation (Financial Hardship) →",
      hint: "No coupon code required · Immediate confirmed booking",
    },
    booking: {
      title: "Book an Appointment",
      subtitle: "Select your preferred slot, share your medical symptoms, and connect with Dr. Dhondup Tashi.",
      step1Title: "1. Select Date & Slot",
      step2Title: "2. Patient Details",
      step3Title: "3. Confirmation",
      fullName: "Patient Full Name",
      mobile: "Mobile Number (WhatsApp)",
      mobileHint: "Used to send your Google Meet link & reminder via WhatsApp.",
      email: "Email Address",
      emailHint: "Booking receipt and calendar invitation will be sent here.",
      age: "Age (Years)",
      language: "Preferred Consultation Language",
      symptoms: "Symptoms or Reason for Consultation",
      symptomsPlaceholder: "Briefly describe your symptoms, how long you've had them, or existing diagnoses...",
      financialSupportBannerTitle: "Financially Challenged or Low Income?",
      financialSupportBannerDesc: "Dr. Dhondup Tashi provides 100% free consultation (₹0) for patients facing financial hardship.",
      financialSupportActiveBadge: "🤝 Community Care: 100% Free Consultation (₹0)",
      applyFinancialSupportBtn: "Apply for Free Consultation (₹0)",
      removeFinancialSupportBtn: "Switch to Standard Consultation (₹750)",
      standardFee: "Standard Consultation Fee",
      totalPayable: "Total Payable",
      freeWaiver: "Financial Hardship Waiver (-100%)",
      confirmFreeBtn: "Confirm Free Consultation (₹0)",
      proceedPayBtn: "Proceed to Pay via UPI QR — ₹750",
      confirmedTitle: "Consultation Confirmed",
      confirmedDesc: "Your teleconsultation has been successfully scheduled. Details have been sent to your WhatsApp and Email.",
      joinMeetBtn: "Join Google Meet Room",
      bookingRefLabel: "Booking Reference",
      dateLabel: "Date",
      timeLabel: "Time Slot",
    },
    footer: {
      doctorName: "Dr. Dhondup Tashi",
      bioLine1: "Family Physician & Clinical Sonologist · Chief Medical Officer at Gaden Jangtse Hospital, Mundgod, Karnataka.",
      bioLine2: "Accessible, evidence-based online consultations via Google Meet.",
      quickLinks: "Quick Links",
      consultationHours: "Consultation Hours",
      dailyTiming: "Daily 6:30 PM – 8:30 PM IST (Online)",
      rights: "All rights reserved. Dedicated to compassionate community healthcare.",
      kmcNote: "Registered with Karnataka Medical Council (KMC No. 1,05,969). Telemedicine provided in accordance with NMC Telemedicine Practice Guidelines.",
    },
  },

  bo: {
    nav: {
      home: "གཙོ་ངོས།",
      consultFor: "སྨན་བཅོས་ཁྱབ་ཁོངས།",
      about: "སྨན་པའི་ངོ་སྤྲོད།",
      howItWorks: "བརྒྱུད་རིམ།",
      pricing: "རིན་གོང་དང་གནས་ཚུལ།",
      bookAppointment: "དུས་ཚོད་མངགས་ཉོ།",
      financialSupport: "དཔལ་འབྱོར་རོགས་སྐྱོབ། (₹༠)",
    },
    hero: {
      doctorName: "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས།",
      awardEyebrow: "ཉམས་མྱོང་ལོ་ངོ་ ༢༡ ལྷག་ལྡན་པའི་གཟེངས་རྟགས་ཐོབ་པའི་སྨན་པ་ཆེན་མོ།",
      credentials: "ཁྱིམ་ཚང་སྨན་པ། · སྒྲ་རླབས་བརྟག་དཔྱད་སྨན་པ། · སྨན་ཁང་གཙོ་འཛིན། · མི་མང་འཕྲོད་བསྟེན་དོ་ཁུར་བ།",
      tagline: "བོད་པ་དང་། ལ་དྭགས། ལ་ཧུལ་སྤི་ཏི། མོན་པ་བཅས་ཀྱི་མི་མང་ལ་དམིགས་པའི་དྲ་ཐོག་སྨན་བཅོས་བརྟག་དཔྱད་ཞབས་ཞུ།",
      bookCta: "དུས་ཚོད་མངགས་ཉོ། · ₹༧༥༠",
      freeConsultCta: "🤝 དཔལ་འབྱོར་དཀའ་ངལ་ཅན་ལ་རིན་མེད་སྨན་བཅོས། (₹༠)",
      viewExpertise: "སྨན་བཅོས་ཁྱབ་ཁོངས་གཟིགས། →",
      timingBadge: "ཉིན་ལྟར་དགོང་དྲོ་ཆུ་ཚོད་ ༦:༣༠ ནས་ ༨:༣༠ བར།",
      durationBadge: "སྐར་མ་ ༢༠ རིང་།",
      videoBadge: "Google Meet བརྒྱུད་དྲ་ཐོག་བརྙན་ལམ།",
      trustNote: "ཉེན་མེད་དངུལ་སྤྲོད། · Google Meet ཐད་སྦྲེལ། · WhatsApp & Email བརྒྱུད་གཏོང་རྒྱུ།",
      aboutDocBtn: "སྨན་པའི་ངོ་སྤྲོད།",
    },
    howItWorks: {
      title: "དྲ་ཐོག་སྨན་བཅོས་བསྟེན་གཏུག་བྱེད་སྟངས།",
      subtitle: "ཁྱིམ་ནས་ཐད་ཀར་གསང་རྒྱ་ལྡན་པའི་ Google Meet བརྒྱུད་གོ་རིམ་གསུམ་གྱི་ཐོག་ནས་སྨན་པར་བསྟེན་གཏུག་གནང་ཐུབ།",
      step1Title: "ཚེས་གྲངས་དང་དུས་ཚོད་འདེམས་པ།",
      step1Desc: "ཉིན་ ༡༤ ནང་ཚུན་གྱི་དུས་ཚོད་གང་རུང་འདེམས་ཐུབ། ཉིན་ལྟར་དགོང་དྲོ་ཆུ་ཚོད་ ༦:༣༠ ནས་ ༨:༣༠ བར་བསྟེན་གཏུག་གནང་ཆོག",
      step2Title: "གནས་ཚུལ་སྐོང་བ་དང་རིན་དངུལ་སྤྲོད་པ།",
      step2Desc: "ནད་རྟགས་དང་སྐད་ཡིག་ (བོད་ཡིག དབྱིན་ཇི། ལ་དྭགས་སྐད། ལ་ཧུལ་སྤི་ཏི) འདེམས་པ། UPI QR བརྒྱུད་སྒོར་ ༧༥༠ སྤྲོད་པའམ། དཔལ་འབྱོར་དཀའ་ངལ་ཡོད་ཚེ་ ༡༠༠% རིན་མེད་འདེམས་ཆོག",
      step3Title: "Google Meet བརྒྱུད་བསྟེན་གཏུག་བྱེད་པ།",
      step3Desc: "དུས་ཐོག་ཏུ་ WhatsApp དང་གློག་འཕྲིན་བརྒྱུད་ Google Meet ཐད་སྦྲེལ་འབྱོར་ནས་སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་ལ་དངོས་སུ་བསྟེན་གཏུག་གནང་རྒྱུ།",
    },
    consultFor: {
      title: "སྨན་བཅོས་བརྟག་དཔྱད་ཁྱབ་ཁོངས།",
      subtitle: "ནང་ནད་རིག་པའི་ཕྱོགས་ཡོངས་བརྟག་དཔྱད་དང་། གཅོང་ནད་སྟངས་འཛིན། སྨན་བཅོས་ལམ་སྟོན།",
      areas: [
        {
          title: "སྤྱིར་བཏང་ནད་རིགས་དང་གཅོང་ནད་སྟངས་འཛིན།",
          category: "ཁྱིམ་ཚང་སྨན་བཅོས།",
          description: "ལུས་ཀྱི་ནད་གཞི་སྣ་མང་དང་། གཅོང་ནད། རྒྱུན་ལྡན་འཕྲོད་བསྟེན་ལྟ་རྟོག་བཅས་ཀྱི་ཕྱོགས་ཡོངས་བརྟག་དཔྱད།",
        },
        {
          title: "ལུས་ཡོངས་བརྟག་དཔྱད་དང་ནད་གཞི་སྔོན་འགོག",
          category: "སྔོན་འགོག་སྨན་བཅོས།",
          description: "རྒྱུན་ལྡན་བདེ་ཐང་བརྟག་དཔྱད། ཉེན་ཁ་ངོས་འཛིན། འཚོ་བའི་གོམས་གཤིས་ལེགས་བཅོས་དང་ནད་གཞི་སྔོན་འགོག",
        },
        {
          title: "མཆིན་པའི་ནད་གཞི་ཁག (Liver Diseases)",
          category: "མཆིན་པའི་སྨན་བཅོས།",
          description: "མཆིན་པའི་ཚིལ་ཞག མཆིན་ཚད་ (Hepatitis B/C) མཆིན་པའི་བྱེད་ལས་ཉམས་པ་སོགས་ལ་བརྟག་དཔྱད་དང་སྨན་བཅོས།",
        },
        {
          title: "གཅིན་སྙི་ཟ་ཁུ་དང་ཁྲག་ཤེད་མཐོ་བའི་ནད།",
          category: "གཅིན་སྙི་དང་ཁྲག་ཤེད།",
          description: "གཅིན་སྙི་ཟ་ཁུའི་ནད། ཁྲག་ཤེད་མཐོ་བ། ཁྲག་ནང་ཚིལ་ཞག་མཐོ་བ་སོགས་ལ་སྨན་བཅོས་ལམ་སྟོན།",
        },
        {
          title: "ཕོ་བ་དང་རྒྱུ་མའི་ནད་གཞི་ཁག (Gastrointestinal)",
          category: "ཕོ་རྒྱུའི་སྨན་བཅོས།",
          description: "ཕོ་བའི་སྐྱུར་ལྡང་། ཕོ་ཚད། ཟས་མི་འཇུ་བ། རྒྱུ་མའི་ནད་གཞི་སོགས་ལ་བརྟག་དཔྱད་དང་སྨན་བཅོས།",
        },
        {
          title: "མཁལ་མའི་ནད་དང་རྡོ་སྐྱོན་སྔོན་འགོག (Kidney Care)",
          category: "མཁལ་མའི་སྨན་བཅོས།",
          description: "མཁལ་མའི་ནུས་པ་ལྟ་རྟོག གཅིན་ནང་སྤྲི་དཀར་འབབ་པ། མཁལ་མར་རྡོ་ཆགས་པ་སྔོན་འགོག་བཅས་ཀྱི་བརྟག་དཔྱད།",
        },
      ],
    },
    about: {
      eyebrow: "ལོ་རྒྱུས་དང་སྨན་པའི་ཐོབ་ཐང་།",
      title: "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་ཀྱི་ངོ་སྤྲོད།",
      role: "ཁྱིམ་ཚང་སྨན་པ། · སྒྲ་རླབས་བརྟག་དཔྱད་སྨན་པ། · སྨན་ཁང་གཙོ་འཛིན། · མི་མང་འཕྲོད་བསྟེན་དོ་ཁུར་བ།",
      bioParagraph1: "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་ནི་ལོ་ངོ་ ༢༡ ལྷག་གི་སྨན་བཅོས་ཉམས་མྱོང་ལྡན་པའི་ཁྱིམ་ཚང་སྨན་པ་ཆེན་མོ་ཞིག་ཡིན། ཁོང་གིས་རྒྱ་གར་ལྷོ་ཕྱོགས་མོན་གྷོ་དགའ་ལྡན་བྱང་རྩེ་སྨན་ཁང་གི་སྨན་པ་གཙོ་བོའི་ཐུགས་འགན་བཞེས་བཞིན་ཡོད་ལ། ཕྱི་ལོ་ ༢༠༡༥ ནས་བཟུང་ RDTS འཕྲོད་བསྟེན་འགན་འཛིན་དང་། བོད་མིའི་སྒྲིག་འཛུགས་འཕྲོད་བསྟེན་ལས་ཁུངས་ཀྱི་སློབ་སྟོན་པའི་ཐུགས་འགན་ཡང་བཞེས་ཡོད།",
      bioParagraph2: "ཁོང་གིས་ཤིམ་ལ་ IGMC ནས་ MBBS ཐོན་པ་དང་། ལྷོ་ཕྱོགས་ CMC Vellore ནས་ཁྱིམ་ཚང་སྨན་བཅོས་རིག་པའི་ (Family Medicine) གཙུག་ལག་སློབ་དཔོན་གྱི་ལག་ཁྱེར་ཨང་རིམ་དང་པོའི་ཐོག་ནས་བླངས། དེ་བཞིན་གྲོང་གསེབ་གཤག་བཅོས་དང་སྒྲ་རླབས་བརྟག་དཔྱད་ (Sonology) ཐད་ལག་ཁྱེར་ཡོད་པའི་སྨན་པ་ཞིག་ཀྱང་ཡིན།",
      bioParagraph3: "སྨན་པ་མཆོག་གིས་ཐེ་ཝན་ (TVGH Taiwan) སྨན་ཁང་ཆེན་མོ་ནས་སྙིང་གི་སྒྲ་རླབས་བརྟག་དཔྱད་ (Echocardiography) ཐོག་མཐོ་རིམ་སྦྱོང་བརྡར་མཐར་ཕྱིན་པ་དང་། རྒྱལ་སྤྱིའི་མཛའ་མཐུན་ཕོ་ཉའི་གཟེངས་རྟགས་ཀྱང་ཐོབ་ཡོད།",
      bioParagraph4: "མི་མང་འཕྲོད་བསྟེན་ལ་སྙིང་ཉེ་བའི་སྨན་པ་ཁོང་གིས་མཆིན་ཚད་དང་། ཕོ་བའི་སྐྲན་ནད། གཅིན་སྙི། མཁལ་ནད་སྔོན་འགོག་ཐོག་སྣེ་ཁྲིད་གནང་ཡོད་ལ། བཙན་བྱོལ་བོད་མིའི་སྤྱི་ཚོགས་ནང་ཐོག་མའི་མཁལ་མའི་འཕྲུལ་འཁོར་ (Dialysis Unit) འཛུགས་སྐྲུན་མཛད་ཡོད།",
      badge1Title: "སྨན་ཁང་གཙོ་འཛིན། (CMO)",
      badge1Subtitle: "དགའ་ལྡན་བྱང་རྩེ་སྨན་ཁང་། · ཉམས་མྱོང་ལོ་ངོ་ ༢༡ ལྷག",
      badge2Title: "རྒྱལ་སྤྱིའི་མཛའ་མཐུན་ཕོ་ཉ།",
      badge2Subtitle: "ཐེ་ཝན་ TVGH སྨན་ཁང་ཆེན་མོ།",
      credentialsList: [
        "MBBS — IGMC Shimla",
        "M.MED.FAMILY MEDICINE (Distinction, CMC Vellore)",
        "Certified Clinical Sonologist : PGDU ,IOUT (New Delhi)",
        "Postgraduate Rural Surgery Residency - DNB",
        "Advanced Echocardiography — TVGH Taiwan",
        "Chief Medical Officer, Gaden Jangtse Hospital",
        "Health Chair RDTS & CTA Health Advisor",
        "Dr. Chetan Bettagowda Award (Machik)",
      ],
    },
    pricing: {
      title: "སྨན་བཅོས་རིན་གོང་དང་གནས་ཚུལ།",
      subtitle: "གསལ་པོ་དང་དྲང་བདེན་གྱི་སྨན་བཅོས་རིན་གོང་དང་། དཔལ་འབྱོར་དཀའ་ངལ་ཅན་ལ་རིན་མེད་རོགས་སྐྱོབ།",
      feeLabel: "སྤྱིར་བཏང་སྨན་བཅོས་རིན་གོང་།",
      feeValue: "ཐེངས་རེར་ ₹༧༥༠",
      durationLabel: "བསྟེན་གཏུག་དུས་ཡུན།",
      durationValue: "Google Meet བརྒྱུད་སྐར་མ་ ༢༠",
      languageLabel: "སྐད་ཡིག་ཞབས་ཞུ།",
      languageValue: "བོད་ཡིག དབྱིན་ཇི། ལ་དྭགས་སྐད། ལ་ཧུལ་སྤི་ཏིའི་སྐད།",
      hoursLabel: "བསྟེན་གཏུག་དུས་ཚོད།",
      hoursValue: "ཉིན་ལྟར་དགོང་དྲོ་ཆུ་ཚོད་ ༦:༣༠ ནས་ ༨:༣༠ བར།",
      policyTitle: "དུས་ཐོག་ངེས་གཏན་དང་དུས་ཚོད་བརྗེ་འགྱུར་སྲིད་བྱུས།",
      policyDesc: "དུས་ཚོད་མངགས་ཉོ་གྲུབ་མ་ཐག་ Google Meet ཐད་སྦྲེལ་འབྱོར་རྒྱུ་དང་། བསྟེན་གཏུག་མ་བྱས་པའི་ཆུ་ཚོད་ ༦ སྔོན་ལ་དུས་ཚོད་བརྗེ་འགྱུར་གནང་ཆོག",
    },
    communityCare: {
      title: "མི་མང་བདེ་དོན་དང་དཔལ་འབྱོར་རོགས་སྐྱོབ།",
      badge: "༡༠༠% རིན་མེད་སྨན་བཅོས། · ₹༠",
      desc: "དཔལ་འབྱོར་གྱི་དཀའ་ངལ་རྐྱེན་གྱིས་སྨན་བཅོས་མ་རག་པ་གཏན་ནས་མི་ཡོང་བའི་ཆེད་དུ། དཔལ་འབྱོར་དཀའ་ངལ་ཅན་དང་ཉམ་ཐག་རྣམས་ལ་རིན་དངུལ་གང་ཡང་མི་དགོས་པར་ ༡༠༠% རིན་མེད་ཐོག་སྨན་བཅོས་བསྟེན་གཏུག་གནང་ཆོག",
      cta: "དཔལ་འབྱོར་དཀའ་ངལ་ཅན་གྱི་རིན་མེད་དུས་ཚོད་མངགས་ཉོ། →",
      hint: "ཀུ་པོན་ཨང་གྲངས་མི་དགོས། དུས་ཐོག་ཏུ་དུས་ཚོད་ངེས་གཏན་འབྱུང་།",
    },
    booking: {
      title: "སྨན་བཅོས་དུས་ཚོད་མངགས་ཉོ།",
      subtitle: "དུས་ཚོད་འདེམས་པ་དང་ནད་རྟགས་གསུངས་ནས་སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་ལ་དྲ་ཐོག་ནས་བསྟེན་གཏུག་གནང་རོགས།",
      step1Title: "༡. ཚེས་གྲངས་དང་དུས་ཚོད་འདེམས་པ།",
      step2Title: "༢. ནད་པའི་གནས་ཚུལ།",
      step3Title: "༣. ངེས་གཏན་བྱེད་པ།",
      fullName: "ནད་པའི་རུས་མིང་ཆ་ཚང་།",
      mobile: "ཁ་པར་ཨང་གྲངས། (WhatsApp)",
      mobileHint: "WhatsApp བརྒྱུད་ Google Meet ཐད་སྦྲེལ་དང་དྲན་སྐུལ་གཏོང་རྒྱུར་བཀོལ་རྒྱུ།",
      email: "གློག་འཕྲིན་ཁ་བྱང་། (Email)",
      emailHint: "དུས་ཚོད་ངེས་གཏན་གྱི་གནས་ཚུལ་གློག་འཕྲིན་ཐོག་གཏོང་རྒྱུ།",
      age: "ལོ། (Years)",
      language: "བསྟེན་གཏུག་སྐབས་ཀྱི་སྐད་ཡིག",
      symptoms: "ནད་རྟགས་སམ་སྨན་བཅོས་དགོས་དོན།",
      symptomsPlaceholder: "ནད་རྟགས་དང་། ན་ནས་དུས་ཡུན་ཇི་ཙམ་སོང་མིན། སྔོན་མའི་བརྟག་དཔྱད་ཡིག་ཆ་སོགས་མདོར་བསྡུས་འབྲི་རོགས...",
      financialSupportBannerTitle: "དཔལ་འབྱོར་དཀའ་ངལ་ཅན་དང་ཉམ་ཐག་ཡིན་ནམ།",
      financialSupportBannerDesc: "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་གིས་དཔལ་འབྱོར་དཀའ་ངལ་ཅན་ལ་ ༡༠༠% རིན་མེད་སྨན་བཅོས་ (₹༠) གནང་གི་ཡོད།",
      financialSupportActiveBadge: "🤝 མི་མང་བདེ་དོན་རོགས་སྐྱོབ།: ༡༠༠% རིན་མེད་སྨན་བཅོས། (₹༠)",
      applyFinancialSupportBtn: "རིན་མེད་སྨན་བཅོས་ (₹༠) འདེམས་པ།",
      removeFinancialSupportBtn: "སྤྱིར་བཏང་སྨན་བཅོས་ (₹༧༥༠) ལ་བརྗེ་བ།",
      standardFee: "སྤྱིར་བཏང་སྨན་བཅོས་རིན་གོང་།",
      totalPayable: "སྤྲོད་དགོས་པའི་རིན་དངུལ།",
      freeWaiver: "དཔལ་འབྱོར་དཀའ་ངལ་རོགས་སྐྱོབ། (-༡༠༠%)",
      confirmFreeBtn: "རིན་མེད་དུས་ཚོད་ངེས་གཏན་བྱེད་པ། (₹༠)",
      proceedPayBtn: "ཡུ་པི་ཨའི་ (UPI) བརྒྱུད་སྒོར་ ༧༥༠ སྤྲོད་པ།",
      confirmedTitle: "སྨན་བཅོས་དུས་ཚོད་ངེས་གཏན་བྱུང་སོང་།",
      confirmedDesc: "ཁྱེད་ཀྱི་དྲ་ཐོག་སྨན་བཅོས་དུས་ཚོད་ལེགས་གྲུབ་བྱུང་སོང་། ཞིབ་ཕྲའི་གནས་ཚུལ་ WhatsApp དང་གློག་འཕྲིན་ཐོག་བཏང་ཡོད།",
      joinMeetBtn: "Google Meet ཁང་མིག་ཏུ་འཛུལ་བ།",
      bookingRefLabel: "མངགས་ཉོའི་ཨང་གྲངས།",
      dateLabel: "ཚེས་གྲངས།",
      timeLabel: "དུས་ཚོད།",
    },
    footer: {
      doctorName: "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས།",
      bioLine1: "ཁྱིམ་ཚང་སྨན་པ་དང་སྒྲ་རླབས་བརྟག་དཔྱད་སྨན་པ། · མོན་གྷོ་དགའ་ལྡན་བྱང་རྩེ་སྨན་ཁང་གི་སྨན་པ་གཙོ་བོ།",
      bioLine2: "Google Meet བརྒྱུད་དྲ་ཐོག་སྨན་བཅོས་བསྟེན་གཏུག་ཞབས་ཞུ།",
      quickLinks: "མྱུར་མགྱོགས་ཐད་སྦྲེལ།",
      consultationHours: "བསྟེན་གཏུག་དུས་ཚོད།",
      dailyTiming: "ཉིན་ལྟར་དགོང་དྲོ་ཆུ་ཚོད་ ༦:༣༠ ནས་ ༨:༣༠ བར།",
      rights: "ཐོབ་ཐང་ཡོད་ཚད་བདག་དབང་ཡོད། མི་མང་འཕྲོད་བསྟེན་བདེ་དོན་ལ་དམིགས་པའོ།",
      kmcNote: "ཀར་ན་ཊ་ཀ་སྨན་པའི་ལྷན་ཚོགས་ (KMC No. 1,05,969) དེབ་སྐྱེལ་ཡོད་པའི་སྨན་པ།",
    },
  },
};
