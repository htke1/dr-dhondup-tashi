import Link from "next/link";
import Image from "next/image";
import { APP_CONFIG } from "@/lib/config";
import FamilyHeadIcon from "@/components/FamilyHeadIcon";

/* =========================================================
   HERO SECTION
   ========================================================= */
export function HeroSection() {
  return (
    <section
      className="hero-section"
      aria-labelledby="hero-heading"
      id="hero"
    >
      <div className="container">
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3.5rem",
            alignItems: "center",
          }}
        >
          {/* Left: text content */}
          <div>
            {/* Eyebrow */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.25rem",
              }}
            >
              <span
                style={{
                  width: "24px",
                  height: "2px",
                  background: "var(--color-saffron)",
                  display: "inline-block",
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--color-saffron)",
                }}
              >
                Award winning physician 21+ years of experience
              </span>
            </div>

            {/* Mobile-only compact doctor card (avatar + Instagram) */}
            <div className="hero-mobile-card">
              <div style={{ display: "flex", alignItems: "center", gap: "1.125rem" }}>
                {/* Circular avatar - enlarged */}
                <div style={{
                  width: "108px",
                  height: "108px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                  border: "3px solid rgba(123,45,62,0.25)",
                  boxShadow: "0 6px 18px rgba(123,45,62,0.18)",
                }}>
                  <Image
                    src="/images/HomePagePicture.jpeg"
                    alt="Dr. Dhondup Tashi"
                    width={108}
                    height={108}
                    style={{ objectFit: "cover", objectPosition: "center top", width: "100%", height: "100%" }}
                  />
                </div>
                {/* Name */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 700,
                    fontSize: "1.45rem",
                    color: "var(--color-maroon)",
                    lineHeight: 1.2,
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}>
                    Dr. Dhun Tashi
                  </p>
                </div>
                {/* Instagram pill */}
                <a
                  href="https://www.instagram.com/dr_dhun_tashi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    textDecoration: "none",
                    background: "linear-gradient(135deg, #fdf0f8, #fff5f0)",
                    border: "1.5px solid rgba(188,24,136,0.3)",
                    borderRadius: "var(--radius-full)",
                    padding: "0.45rem 0.85rem",
                    flexShrink: 0,
                    boxShadow: "0 2px 8px rgba(188,24,136,0.12)",
                  }}
                  aria-label="Follow on Instagram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="ig-mob-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f09433" />
                        <stop offset="50%" stopColor="#dc2743" />
                        <stop offset="100%" stopColor="#bc1888" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-mob-grad)" strokeWidth="1.75" />
                    <circle cx="12" cy="12" r="4.5" stroke="url(#ig-mob-grad)" strokeWidth="1.75" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-mob-grad)" />
                  </svg>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#bc1888" }}>Follow</span>
                </a>
              </div>
            </div>

            {/* Heading */}
            <h1
              id="hero-heading"
              className="hero-heading hero-heading-desktop"
              style={{ marginBottom: "0.5rem", color: "var(--color-charcoal)", lineHeight: 1.15 }}
            >
              Dr. Dhun Tashi
            </h1>

            {/* Sub-role line */}
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "var(--color-maroon)",
                letterSpacing: "0.02em",
                marginBottom: "0.85rem",
              }}
            >
              Family Physician &middot; Clinical Sonologist &middot; Chief Medical Officer &middot; Community Health Advocate
            </p>

            {/* About the Doctor button just above third box */}
            <div style={{ marginBottom: "1.1rem" }}>
              <Link
                href="#about"
                className="btn btn-secondary btn-sm"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.8125rem",
                  padding: "0.38rem 0.85rem",
                  borderRadius: "var(--radius-full)",
                }}
              >
                <span>About the Doctor</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Third box: Dedicated online consultation */}
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
                color: "var(--color-maroon)",
                marginBottom: "1.75rem",
                fontStyle: "italic",
                fontWeight: 600,
                lineHeight: 1.5,
                background: "var(--color-saffron-pale)",
                border: "1.5px solid rgba(196,127,58,0.35)",
                borderRadius: "var(--radius-md)",
                padding: "0.6rem 1rem",
              }}
            >
              Dedicated online consultation for Tibetan, Ladakhi, Lahaul-Spiti and Monpa communities.
            </p>

            {/* Fee + duration badges */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              <span className="badge badge-maroon" style={{ fontSize: "0.85rem", padding: "0.35rem 0.85rem" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {APP_CONFIG.consultationFeeDisplay} per consultation
              </span>
              <span className="badge badge-saffron" style={{ fontSize: "0.85rem", padding: "0.35rem 0.85rem" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                {APP_CONFIG.appointmentDurationMinutes} minutes
              </span>
              <span className="badge badge-saffron" style={{ fontSize: "0.85rem", padding: "0.35rem 0.85rem" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polygon points="23 7 16 12 23 17 23 7"/>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
                Live Video via Google Meet
              </span>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center" }}>
              <Link href="/book" className="btn btn-primary btn-lg" id="hero-book-btn">
                Book a Consultation
              </Link>
              <Link
                href="/book?subsidy=financial-aid"
                className="btn btn-secondary btn-lg"
                id="hero-free-consultation-btn"
                style={{
                  borderColor: "var(--color-maroon)",
                  color: "var(--color-maroon)",
                  background: "rgba(123, 45, 62, 0.05)",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <span aria-hidden="true">🤝</span>
                <span>Free Consultation (Financially Challenged &amp; Poor)</span>
              </Link>
              <Link href="#consult-for" className="btn btn-ghost btn-sm" style={{ color: "var(--color-charcoal-muted)" }}>
                View Clinical Expertise &rarr;
              </Link>
            </div>

            {/* Trust note */}
            <p
              style={{
                marginTop: "1.5rem",
                fontSize: "0.8125rem",
                color: "var(--color-charcoal-muted)",
                display: "flex",
                alignItems: "center",
                gap: "0.375rem",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Secure Payment &middot; Instant Google Meet Link &middot; Email Confirmation
            </p>
          </div>

          {/* Right: doctor hero photo */}
          <div
            className="hero-photo"
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "420px",
                aspectRatio: "4/5",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                boxShadow: "0 24px 48px -12px rgba(123, 45, 62, 0.22), 0 0 0 1px var(--color-border-soft)",
                background: "var(--color-cream-soft)",
              }}
            >
              <Image
                src="/images/HomePagePicture.jpeg"
                alt="Dr. Dhondup Tashi — Family Physician & Clinical Sonologist"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority
              />

              {/* Floating hospital & experience card */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1.25rem",
                  left: "1.25rem",
                  right: "1.25rem",
                  background: "rgba(255, 255, 255, 0.94)",
                  backdropFilter: "blur(12px)",
                  padding: "0.875rem 1.125rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(123, 45, 62, 0.15)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                }}
              >
                <div>
                  <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "0.95rem", color: "var(--color-maroon)", margin: 0 }}>
                    Dr. Dhun Tashi
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "var(--color-charcoal-soft)", margin: "0.15rem 0 0 0" }}>
                    Chief Medical Officer &middot; Gaden Jangtse Hospital
                  </p>
                </div>
                <a
                  href="https://www.instagram.com/dr_dhun_tashi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.2rem",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                  aria-label="Follow Dr. Dhun Tashi on Instagram"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="ig-hero-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f09433" />
                        <stop offset="25%" stopColor="#e6683c" />
                        <stop offset="50%" stopColor="#dc2743" />
                        <stop offset="75%" stopColor="#cc2366" />
                        <stop offset="100%" stopColor="#bc1888" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-hero-grad)" strokeWidth="1.75" />
                    <circle cx="12" cy="12" r="4.5" stroke="url(#ig-hero-grad)" strokeWidth="1.75" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-hero-grad)" />
                  </svg>
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "#bc1888", whiteSpace: "nowrap" }}>
                    @dr_dhun_tashi
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONSULT FOR / CLINICAL EXPERTISE SECTION
   ========================================================= */
export function ConsultForSection() {
  const consultAreas = [
    {
      title: "General Medical & Chronic Disease Management",
      category: "Primary & Family Care",
      description: "Comprehensive medical assessments for multi-system symptoms, chronic illnesses, and ongoing health management.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <line x1="12" y1="8" x2="12" y2="14" />
          <line x1="9" y1="11" x2="15" y2="11" />
        </svg>
      ),
    },
    {
      title: "Full Body Check-ups & Preventive Healthcare",
      category: "Preventive Medicine",
      description: "Routine health screening, risk factor evaluation, lifestyle modifications, and proactive disease prevention.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 3v5a4.5 4.5 0 0 0 9 0V3" />
          <path d="M18 3v5a9 9 0 0 1-18 0V3" />
          <path d="M18 8v8a3 3 0 0 1-3 3h-1" />
          <circle cx="11" cy="19" r="3" />
        </svg>
      ),
    },
    {
      title: "Liver Diseases & Disorders",
      category: "Hepatology",
      description: "Evaluation and management of Fatty Liver, Chronic Hepatitis B, elevated liver enzymes, and chronic hepatic conditions.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 14c-.8-3.5 1-7.5 5.5-8.5 5-1.2 9.5.5 10.5 3 1.2 3 .5 7-2.5 8.5-3.5 1.8-9.5 1.5-13.5-3z" />
          <path d="M13 5.8c.2 3.2-1 6.2-3.5 8.2" />
          <path d="M11 17.5v2.5" />
          <path d="M9.5 20h3" />
        </svg>
      ),
    },
    {
      title: "Diabetes, Hypertension & Lifestyle Diseases",
      category: "Endocrinology & Cardio-metabolic",
      description: "Personalized clinical guidance for Type 2 Diabetes, high blood pressure, hyperlipidemia, and metabolic health.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.7l5.66 5.66a8 8 0 1 1-11.31 0z" />
          <path d="M8.5 13h1.5l1-2 1.5 4 1-2h2" />
        </svg>
      ),
    },
    {
      title: "Gastrointestinal & Digestive Problems",
      category: "Gastroenterology",
      description: "Diagnosis and care for chronic acidity, GERD, gastritis, irritable bowel syndrome (IBS), and recurrent indigestion.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2v4c0 1.5-.8 3-1.8 4.5-1.5 2.2-1.7 4.8-.7 7.2 1.2 2.8 4 4.3 7 4.3 4.5 0 7.5-3.2 7.5-7.5 0-3.5-1.8-5.8-3.5-7.2-.8-.7-1.5-1.5-1.5-3.3V2" />
          <path d="M10.5 11.5c1 1.5 1.8 2.8 1.8 4.5 0 1.5-.8 2.5-2.3 2.5" />
        </svg>
      ),
    },
    {
      title: "Kidney Diseases & Kidney Stone Prevention",
      category: "Nephrology",
      description: "Renal health evaluation, chronic kidney disease monitoring, proteinuria review, and stone recurrence prevention.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 3.5C4.5 5.2 3 8.8 3 13c0 4.8 2.8 8.5 7 8.5 3.8 0 6.5-3 6.5-7.5 0-2.2-.6-4.2-1.8-5.8" />
          <path d="M14.7 8.2c-.8-1.5-2-2.8-3.5-3.5-1.2-.6-2.5-.9-3.7-.9" />
          <path d="M14.5 12c-1.5 0-2.5 1-2.5 2s1 2 2.5 2" />
          <path d="M14 14h3.5v7" />
        </svg>
      ),
    },
    {
      title: "Minor Surgical Conditions",
      category: "Surgical Second Opinions",
      description: "Clinical evaluation for minor surgical conditions, post-operative wound healing, and surgical second opinions.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m19 4-3.5 3.5 1.5 1.5L20.5 5.5A1.4 1.4 0 0 0 19 4z" />
          <path d="M15.5 7.5 5 18a2.12 2.12 0 0 0 3 3L18.5 10.5" />
          <line x1="8" y1="15" x2="10" y2="17" />
          <line x1="10" y1="13" x2="12" y2="15" />
        </svg>
      ),
    },
    {
      title: "Ultrasound (USG) Report Interpretation",
      category: "Clinical Sonology",
      description: "Detailed secondary review and clinical explanation of abdominal, pelvic, thyroid, and general sonography scans.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="8" y="2" width="8" height="8" rx="2" />
          <path d="M6 10h12l-1.5 3.5a2 2 0 0 1-1.8 1.5H9.3a2 2 0 0 1-1.8-1.5L6 10z" />
          <path d="M8.5 18c2.2 1.2 4.8 1.2 7 0" />
          <path d="M6 21c3.8 2 8.2 2 12 0" />
          <line x1="12" y1="2" x2="12" y2="5" />
        </svg>
      ),
    },
    {
      title: "Echocardiography (ECHO) Report Interpretation",
      category: "Cardiac Imaging Review",
      description: "In-depth review of echocardiogram findings, ejection fraction, valve evaluations, and cardiac ultrasound reports.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1 1 12 6.5a5 5 0 1 1 7.5 6.072z" />
          <path d="M8 12.5h2l1.2-2.5 1.6 5 1.2-2.5h2" />
        </svg>
      ),
    },
  ];

  return (
    <section
      className="section"
      aria-labelledby="consult-for-heading"
      id="consult-for"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="container">
        <div className="section-header" style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="section-eyebrow">Clinical Focus & Services</span>
          <h2 id="consult-for-heading" style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
            Conditions & Services You Can Consult For
          </h2>
          <div className="divider-ornament" aria-hidden="true" style={{ justifyContent: "center" }}>
            <div className="divider-ornament-inner" />
          </div>
          <p style={{ maxWidth: "680px", margin: "0 auto", color: "var(--color-charcoal-soft)", fontSize: "1rem" }}>
            Dr. Dhondup Tashi provides evidence-based clinical consultations, medical second opinions, chronic care planning, and diagnostic report reviews for Tibetan, Ladakhi, Lahaul-Spiti and Monpa communities.
          </p>
        </div>

        {/* 3x3 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {consultAreas.map((area) => (
            <div
              key={area.title}
              className="card card-padded"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                border: "1px solid var(--color-border-soft)",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--color-maroon-muted)",
                      color: "var(--color-maroon)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {area.icon}
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--color-saffron)",
                      background: "var(--color-saffron-pale)",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "var(--radius-full)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {area.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.15rem",
                    color: "var(--color-charcoal)",
                    marginBottom: "0.5rem",
                    lineHeight: 1.35,
                  }}
                >
                  {area.title}
                </h3>

                <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", lineHeight: 1.55 }}>
                  {area.description}
                </p>
              </div>

              <div style={{ marginTop: "1.25rem", paddingTop: "0.75rem", borderTop: "1px solid var(--color-border-soft)" }}>
                <Link
                  href={`/book?reason=${encodeURIComponent(area.title)}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    color: "var(--color-maroon)",
                    textDecoration: "none",
                  }}
                >
                  Book for this condition
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div
          style={{
            marginTop: "3rem",
            background: "var(--color-maroon-muted)",
            border: "1px solid rgba(123, 45, 62, 0.2)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.25rem",
          }}
        >
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--color-maroon)", margin: 0 }}>
              Need a consultation for another medical concern or second opinion?
            </h4>
            <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", margin: "0.25rem 0 0 0" }}>
              You can provide your specific symptoms or recent lab reports during the 3-step booking process.
            </p>
          </div>
          <Link href="/book" className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>
            Book Consultation &middot; {APP_CONFIG.consultationFeeDisplay}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   HOW IT WORKS SECTION
   ========================================================= */
export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Select a date & time",
      description:
        "Choose an available slot between 6:30 PM – 8:30 PM IST. Bookings close at 6:00 PM IST daily.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
    },
    {
      number: "02",
      title: "Enter details & pay",
      description:
        `Provide your symptoms or medical reason and keep related reports ready as a picture or PDF. Choose your preferred language (Tibetan, English, Ladakhi, or Lahual-Spiti) and complete payment (${APP_CONFIG.consultationFeeDisplay} standard, or ${APP_CONFIG.familyHeadSubsidy.feeDisplay} clinical subsidy for fathers & family heads).`,
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
          <line x1="1" y1="10" x2="23" y2="10"/>
        </svg>
      ),
    },
    {
      number: "03",
      title: "Join Google Meet video call",
      description:
        "Receive an instant confirmation email with your dedicated Google Meet link and appointment instructions. Join from your phone, tablet, or laptop.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="23 7 16 12 23 17 23 7"/>
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
        </svg>
      ),
    },
  ];

  return (
    <section
      className="section section-alt"
      aria-labelledby="how-it-works-heading"
      id="how-it-works"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Simple & Transparent</span>
          <h2 id="how-it-works-heading">How Online Consultation Works</h2>
          <div className="divider-ornament" aria-hidden="true" style={{ justifyContent: "center" }}>
            <div className="divider-ornament-inner" />
          </div>
          <p style={{ maxWidth: "520px", margin: "0 auto", color: "var(--color-charcoal-soft)" }}>
            Book your appointment directly without creating an account.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {steps.map((step) => (
            <article
              key={step.number}
              className="card card-padded"
              style={{ position: "relative" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--color-maroon-muted)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-maroon)",
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2rem",
                    fontWeight: 300,
                    color: "var(--color-border)",
                    lineHeight: 1,
                    alignSelf: "center",
                    marginLeft: "auto",
                  }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{step.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--color-charcoal-soft)" }}>
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/book" className="btn btn-primary btn-lg" id="how-book-btn">
            Book an Appointment &middot; {APP_CONFIG.consultationFeeDisplay}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT / BIOGRAPHY SECTION
   ========================================================= */
export function AboutSection() {
  return (
    <section
      className="section"
      aria-labelledby="about-heading"
      id="about"
    >
      <div className="container">
        {/* Mobile-Only Header: Displays cleanly before the photo on compact screens */}
        <div className="about-mobile-header">
          <span className="section-eyebrow">Biography &amp; Qualifications</span>
          <h2 style={{ marginBottom: "0.35rem", fontSize: "clamp(1.75rem, 5vw, 2.2rem)" }}>
            {APP_CONFIG.doctor.name}
          </h2>
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1rem",
              color: "var(--color-maroon)",
              fontStyle: "italic",
              lineHeight: 1.45,
              margin: 0,
            }}
          >
            Family Physician &middot; Clinical Sonologist &middot; Chief Medical Officer &middot; Community Health Advocate
          </p>
          <div className="divider-ornament" aria-hidden="true" style={{ marginBlock: "1.25rem", justifyContent: "center" }}>
            <div className="divider-ornament-inner" />
          </div>
        </div>

        <div className="about-grid">
          {/* Left Column: Photo & Accolade Badges */}
          <div className="about-photo-col">
            <div className="about-photo-wrapper">
              <Image
                src="/images/AboutPicture.jpeg"
                alt="Dr. Dhondup Tashi during clinical patient care"
                fill
                sizes="(max-width: 768px) 280px, 450px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority={false}
              />
            </div>

            {/* Badges Container */}
            <div className="about-badges-container">
              {/* Award Badge */}
              <div
                style={{
                  background: "var(--color-saffron-pale)",
                  border: "1px solid rgba(196,127,58,0.25)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.875rem 1rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "1.1rem" }}>🏅</span>
                  <strong style={{ fontSize: "0.85rem", color: "var(--color-charcoal)" }}>
                    Dr. Chetan Bettagowda Medical Award
                  </strong>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--color-charcoal-soft)", lineHeight: 1.45, margin: 0 }}>
                  Conferred by the Machik organization (Washington D.C.) for pioneering contributions to rural healthcare and medical capacity building.
                </p>
              </div>

              {/* Goodwill Ambassador badge */}
              <div
                style={{
                  background: "var(--color-maroon-muted)",
                  border: "1px solid rgba(123,45,62,0.15)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.875rem 1rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "1rem" }}>🌐</span>
                  <strong style={{ fontSize: "0.85rem", color: "var(--color-maroon)" }}>
                    International Goodwill Ambassador
                  </strong>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--color-charcoal-soft)", lineHeight: 1.45, margin: 0 }}>
                  Taipei Veterans General Hospital (TVGH), Taiwan, following advanced fellowship training in clinical echocardiography.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Full Biography & Credentials */}
          <div>
            {/* Desktop-Only Header */}
            <div className="about-desktop-header">
              <span className="section-eyebrow">Biography &amp; Qualifications</span>
              <h2 id="about-heading" style={{ marginBottom: "0.5rem" }}>
                {APP_CONFIG.doctor.name}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.05rem",
                  color: "var(--color-maroon)",
                  marginBottom: "1.25rem",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                }}
              >
                Family Physician &middot; Clinical Sonologist &middot; Chief Medical Officer &middot; Community Health Advocate
              </p>

              <div className="divider-ornament" aria-hidden="true">
                <div className="divider-ornament-inner" />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem", fontSize: "0.95rem", lineHeight: 1.65, color: "var(--color-charcoal)" }}>
              <p>
                <strong>Dr. Dhondup Tashi</strong> is a <strong>Senior Consultant Family Physician</strong> with <strong>more than 21 years of clinical experience</strong>. He serves as <strong>Chief Medical Officer at Gaden Jangtse Hospital</strong>, a charitable community hospital in Mundgod, Karnataka, India. Since 2015, he is serving as the <strong>Health Chair of RDTS</strong> and recently appointed as <strong>advisor to the Health Advisory Committee of the Department of Health, Central Tibetan Administration (CTA), Dharamsala</strong>.
              </p>

              <p>
                He earned his <strong>MBBS from Indira Gandhi Medical College, Shimla</strong>, and completed a <strong>Master&apos;s degree in Family Medicine with distinction at Christian Medical College (CMC), Vellore</strong>. He has also received postgraduate training in <strong>Rural Surgery and Clinical Ultrasonography</strong> and is a certified and registered <strong>Clinical Sonologist</strong>. In addition, he provides ultrasound services as a visiting consultant at Jyoti Health Center in Mundgod.
              </p>

              <p>
                Dr. Tashi completed advanced training in echocardiography at <strong>Taipei Veterans General Hospital (TVGH), Taiwan</strong>, where he was subsequently honoured as an <strong>International Goodwill Ambassador</strong>.
              </p>

              <p>
                His clinical interests and extensive experience include <strong>lifestyle-related diseases, liver and gastrointestinal disorders, preventive healthcare, primary care, and community medicine</strong>.
              </p>

              <p>
                A dedicated advocate for rural and community health, Dr. Tashi has led pioneering initiatives focused on the prevention and treatment of <strong>chronic Hepatitis B, Stomach Cancer, Diabetes, and Kidney Diseases</strong>, and helped establish the <strong>first dialysis unit in the Tibetan refugee community</strong>. He has also contributed to medical education by mentoring young Tibetan doctors and facilitating rural medicine electives for international medical students.
              </p>

              <p style={{ fontStyle: "italic", color: "var(--color-charcoal-mid)" }}>
                Dr. Tashi is committed to providing accessible, evidence-based, and compassionate healthcare. He is passionate about empowering patients through health education and improving the quality of medical care in underserved communities.
              </p>
            </div>

            {/* Structured Credentials Grid */}
            <div className="about-credentials-grid">
              {[
                "MBBS — IGMC Shimla",
                "M.MED.FAMILY MEDICINE (Distinction, CMC Vellore)",
                "Certified Clinical Sonologist : PGDU ,IOUT ( New Delhi )",
                "Postgraduate Rural Surgery Residency - DNB",
                "Advanced Echocardiography — TVGH Taiwan",
                "Chief Medical Officer, Gaden Jangtse Hospital",
                "Health Chair RDTS & CTA Health Advisor",
                "Dr. Chetan Bettagowda Award (Machik)",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    fontSize: "0.85rem",
                    color: "var(--color-charcoal-mid)",
                  }}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-saffron)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ flexShrink: 0, marginTop: "0.2rem" }}
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2rem" }}>
              <Link href="/book" className="btn btn-primary btn-md about-cta-btn">
                Schedule a Consultation with Dr. Tashi
              </Link>
            </div>

            {/* Instagram CTA */}
            <div
              style={{
                marginTop: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                background: "linear-gradient(135deg, #fdf6ef 0%, #fef3f0 100%)",
                border: "1px solid rgba(196,127,58,0.25)",
                borderRadius: "var(--radius-md)",
                padding: "0.85rem 1.1rem",
              }}
            >
              {/* Instagram gradient icon */}
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <defs>
                  <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f09433" />
                    <stop offset="25%" stopColor="#e6683c" />
                    <stop offset="50%" stopColor="#dc2743" />
                    <stop offset="75%" stopColor="#cc2366" />
                    <stop offset="100%" stopColor="#bc1888" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-grad)" strokeWidth="1.75" />
                <circle cx="12" cy="12" r="4.5" stroke="url(#ig-grad)" strokeWidth="1.75" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-grad)" />
              </svg>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: "0.8rem", color: "var(--color-charcoal-muted)", margin: "0 0 0.15rem" }}>
                  Follow for health tips &amp; community updates
                </p>
                <a
                  href="https://www.instagram.com/dr_dhun_tashi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--color-maroon)",
                    textDecoration: "none",
                    letterSpacing: "0.01em",
                  }}
                >
                  @dr_dhun_tashi
                </a>
              </div>
              <a
                href="https://www.instagram.com/dr_dhun_tashi/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ flexShrink: 0, fontSize: "0.8rem", padding: "0.35rem 0.8rem" }}
                aria-label="Follow Dr. Dhun Tashi on Instagram"
              >
                Follow →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONSULTATION INFO SECTION
   ========================================================= */
export function ConsultationInfoSection() {
  const infoItems = [
    {
      label: "Consultation Format",
      value: "Private Video Call via Google Meet",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="23 7 16 12 23 17 23 7"/>
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
        </svg>
      ),
    },
    {
      label: "Duration",
      value: `${APP_CONFIG.appointmentDurationMinutes} minutes dedicated time`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
    },
    {
      label: "Consultation Fee",
      value: `${APP_CONFIG.consultationFeeDisplay} INR per session`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
    },
    {
      label: "Evening Clinical Hours",
      value: "6:30 PM – 8:30 PM IST (6 daily sessions)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
    },
  ];

  return (
    <section
      className="section section-alt"
      aria-labelledby="consultation-heading"
      id="consultations"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Patient Information</span>
          <h2 id="consultation-heading">Consultation Details & Booking Rules</h2>
          <div className="divider-ornament" aria-hidden="true" style={{ justifyContent: "center" }}>
            <div className="divider-ornament-inner" />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
            marginBottom: "3rem",
          }}
        >
          {infoItems.map((item) => (
            <div
              key={item.label}
              className="card card-padded"
              style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "var(--radius-md)",
                  background: "var(--color-maroon-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-maroon)",
                }}
              >
                {item.icon}
              </div>
              <div>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-charcoal-muted)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.05rem",
                    color: "var(--color-charcoal)",
                    fontWeight: 500,
                  }}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Family Head & Father Health Initiative */}
        {APP_CONFIG.familyHeadSubsidy.enabled && (
        <div className="family-initiative-card">
          <div className="family-initiative-header">
            <div className="family-initiative-title-group">
              <div className="family-initiative-icon-box" aria-hidden="true">
                <FamilyHeadIcon size={20} />
              </div>
              <h3 className="family-initiative-title">
                Family Head &amp; Father Health Initiative
              </h3>
            </div>
            <span className="family-initiative-badge">
              Clinical Subsidy · {APP_CONFIG.familyHeadSubsidy.feeDisplay}
            </span>
          </div>

          <p className="family-initiative-body">
            In his years of clinical practice, Dr. Dhondup Tashi has observed that fathers and family heads frequently prioritize their household responsibilities over their personal wellbeing, often delaying medical care until conditions become critical. To encourage proactive checkups, early screening, and timely intervention, a <strong>clinical subsidy ({APP_CONFIG.familyHeadSubsidy.feeDisplay} consultation fee)</strong> is available for all fathers and family heads.
          </p>

          <div className="family-initiative-actions">
            <Link
              href="/book?subsidy=father"
              className="btn btn-primary btn-sm"
              style={{ textDecoration: "none" }}
            >
              Book Subsidized Consultation ({APP_CONFIG.familyHeadSubsidy.feeDisplay}) &rarr;
            </Link>
            <span className="family-initiative-hint">
              No coupon required · 1-click selection in booking details
            </span>
          </div>
        </div>
        )}

        {/* Important notice */}
        <div
          style={{
            background: "var(--color-maroon-muted)",
            border: "1px solid rgba(123,45,62,0.15)",
            borderLeft: "3px solid var(--color-maroon)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem 1.5rem",
            display: "flex",
            gap: "0.875rem",
            alignItems: "flex-start",
            maxWidth: "760px",
            margin: "0 auto",
          }}
          role="note"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-maroon)"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ flexShrink: 0, marginTop: "0.125rem" }}
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <div>
            <p style={{ fontWeight: 600, color: "var(--color-maroon)", marginBottom: "0.25rem", fontSize: "0.95rem" }}>
              Instant Confirmation & Rescheduling Policy
            </p>
            <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", lineHeight: 1.5, margin: 0 }}>
              Your appointment is guaranteed and your Google Meet room created the moment your payment completes. Self-service rescheduling is permitted up to 6 hours before your session. Full refunds are available with at least 48 hours notice.
            </p>
          </div>
        </div>

        {/* Community Care Initiative */}
        {APP_CONFIG.financialAidSubsidy.enabled && (
        <div className="family-initiative-card" style={{ borderColor: "rgba(123, 45, 62, 0.25)", background: "linear-gradient(135deg, #FCF9F5 0%, #F5ECE0 100%)" }}>
          <div className="family-initiative-header">
            <div className="family-initiative-title-group">
              <div className="family-initiative-icon-box" style={{ background: "rgba(123, 45, 62, 0.12)", color: "var(--color-maroon)" }} aria-hidden="true">
                🤝
              </div>
              <h3 className="family-initiative-title">
                Community Care &amp; Financial Support
              </h3>
            </div>
            <span className="family-initiative-badge" style={{ background: "#D1FAE5", color: "#065F46" }}>
              100% Free Consultation · ₹0
            </span>
          </div>

          <p className="family-initiative-body">
            Dr. Dhondup Tashi believes that financial limitations should never prevent anyone from getting expert medical care. If you or your family are economically challenged or unable to afford the fee, you are warmly welcome to book a free consultation with zero payment.
          </p>

          <div className="family-initiative-actions">
            <Link
              href="/book?subsidy=financial-aid"
              className="btn btn-primary btn-sm"
              style={{ textDecoration: "none" }}
            >
              Book Free Consultation (Financial Hardship) &rarr;
            </Link>
            <span className="family-initiative-hint">
              No coupon code required · Immediate confirmed booking
            </span>
          </div>
        </div>
        )}

        <div style={{ textAlign: "center", marginTop: "2.5rem", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <Link href="/book" className="btn btn-primary btn-lg" id="consult-book-btn">
            Book a Consultation &middot; {APP_CONFIG.consultationFeeDisplay}
          </Link>
          <Link
            href="/book?subsidy=financial-aid"
            className="btn btn-secondary btn-lg"
            id="consult-free-aid-btn"
            style={{
              borderColor: "var(--color-maroon)",
              color: "var(--color-maroon)",
              background: "rgba(123, 45, 62, 0.05)",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
            }}
          >
            <span aria-hidden="true">🤝</span>
            <span>Free Consultation (Financially Challenged &amp; Poor)</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
