"use client";

import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import {
  HeroSection,
  ConsultForSection,
  HowItWorksSection,
  AboutSection,
  ConsultationInfoSection,
} from "@/components/HomeSections";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function HomePage() {
  const { isTibetan } = useLanguage();

  return (
    <div className="home-page-shell">
      <SiteNav />

      <main id="main-content">
        {/* Skip to content for accessibility */}
        <a
          href="#main-content"
          style={{
            position: "absolute",
            left: "-9999px",
            top: "auto",
            width: "1px",
            height: "1px",
            overflow: "hidden",
          }}
          className="skip-link"
        >
          Skip to main content
        </a>

        <HeroSection />
        <ConsultForSection />
        <HowItWorksSection />
        <AboutSection />
        <ConsultationInfoSection />
      </main>

      {/* Mobile persistent booking CTA */}
      <div className="mobile-booking-cta" role="complementary" aria-label="Book an appointment">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", width: "100%" }}>
          <Link
            href="/book"
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
            id="mobile-sticky-book-btn"
          >
            {isTibetan ? "དུས་ཚོད་མངགས་ཉོ།" : "Book an Appointment"}
          </Link>
          <Link
            href="/book?subsidy=financial-aid"
            style={{
              textAlign: "center",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--color-maroon)",
              textDecoration: "underline",
              padding: "0.15rem 0",
            }}
          >
            {isTibetan ? "🤝 དཔལ་འབྱོར་དཀའ་ངལ་ཅན་ལ་རིན་མེད་སྨན་བཅོས། (₹༠)" : "🤝 Financially challenged or poor? Book Free Consultation (₹0)"}
          </Link>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
