"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface LanguageSwitchProps {
  className?: string;
  variant?: "nav" | "compact" | "banner";
}

export default function LanguageSwitch({ className, variant = "nav" }: LanguageSwitchProps) {
  const { language, setLanguage, isTibetan } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: "rgba(123, 45, 62, 0.08)",
        borderRadius: "999px",
        padding: "3px",
        border: "1px solid rgba(123, 45, 62, 0.18)",
        userSelect: "none",
      }}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        style={{
          padding: variant === "compact" ? "3px 9px" : "4px 12px",
          borderRadius: "999px",
          border: "none",
          fontSize: variant === "compact" ? "0.75rem" : "0.8125rem",
          fontWeight: language === "en" ? 700 : 500,
          backgroundColor: language === "en" ? "var(--color-maroon)" : "transparent",
          color: language === "en" ? "#FFFFFF" : "var(--color-charcoal)",
          cursor: "pointer",
          transition: "all 0.18s ease-in-out",
          boxShadow: language === "en" ? "0 2px 6px rgba(123, 45, 62, 0.25)" : "none",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span>English</span>
      </button>

      <button
        type="button"
        onClick={() => setLanguage("bo")}
        aria-pressed={language === "bo"}
        style={{
          padding: variant === "compact" ? "3px 9px" : "4px 12px",
          borderRadius: "999px",
          border: "none",
          fontSize: variant === "compact" ? "0.75rem" : "0.8125rem",
          fontFamily: "var(--font-tibetan), var(--font-sans)",
          fontWeight: language === "bo" ? 700 : 500,
          backgroundColor: language === "bo" ? "var(--color-maroon)" : "transparent",
          color: language === "bo" ? "#FFFFFF" : "var(--color-charcoal)",
          cursor: "pointer",
          transition: "all 0.18s ease-in-out",
          boxShadow: language === "bo" ? "0 2px 6px rgba(123, 45, 62, 0.25)" : "none",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span>བོད་ཡིག</span>
      </button>
    </div>
  );
}

