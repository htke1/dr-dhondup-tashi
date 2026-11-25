"use client";

import { useState, useCallback, useEffect, useRef, Fragment } from "react";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { APP_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";
import FamilyHeadIcon from "@/components/FamilyHeadIcon";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/* =========================================================
   TYPES
   ========================================================= */
type Step = 1 | 2 | 3 | 4 | 5;

interface PatientFormData {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  age: string;
  reasonForConsultation: string;
  preferredLanguage: "english" | "tibetan" | "hindi" | "ladakhi" | "lahual_spiti" | "";
  isFamilyHeadDiscount: boolean;
  isFinancialAid: boolean;
}

function formatPatientLanguage(lang: string, isTibetan?: boolean): string {
  switch (lang) {
    case "tibetan":
      return isTibetan ? "བོད་ཡིག (Tibetan)" : "Tibetan";
    case "english":
      return isTibetan ? "དབྱིན་ཇི། (English)" : "English";
    case "hindi":
      return isTibetan ? "ཧིན་དི། (Hindi)" : "Hindi";
    case "ladakhi":
      return isTibetan ? "ལ་དྭགས་སྐད། (Ladakhi)" : "Ladakhi";
    case "lahual_spiti":
      return isTibetan ? "ལ་ཧུལ་སྤི་ཏིའི་སྐད། (Lahaul-Spiti)" : "Lahaul-Spiti";
    default:
      return lang || "English";
  }
}

interface SelectedSlot {
  date: string;       // YYYY-MM-DD
  slotId: string;
  slotLabel: string;
}

const STEPS = [
  { label: "Date", step: 1 as Step },
  { label: "Time", step: 2 as Step },
  { label: "Details", step: 3 as Step },
  { label: "Review", step: 4 as Step },
  { label: "Confirmed", step: 5 as Step },
];


function formatDisplayDate(dateStr: string, isTibetan: boolean): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T12:00:00+05:30");
  if (isTibetan) {
    const dayName = ["གཟའ་ཉི་མ།", "གཟའ་ཟླ་བ།", "གཟའ་མིག་དམར།", "གཟའ་ལྷག་པ།", "གཟའ་ཕུར་བུ།", "གཟའ་པ་སངས།", "གཟའ་སྤེན་པ།"][d.getDay()];
    return `${dayName} ཕྱི་ལོ་ ${d.getFullYear()} ཟླ་ ${d.getMonth() + 1} ཚེས་ ${d.getDate()}`;
  }
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* =========================================================
   BOOKING PAGE
   ========================================================= */
export default function BookingPage() {
  const { t, isTibetan } = useLanguage();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [confirmedAppointment, setConfirmedAppointment] = useState<any>(null);
  const [patientData, setPatientData] = useState<PatientFormData>({
    fullName: "",
    mobileNumber: "",
    emailAddress: "",
    age: "",
    reasonForConsultation: "",
    preferredLanguage: "",
    isFamilyHeadDiscount: false,
    isFinancialAid: false,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlReason = params.get("reason");
      if (urlReason) {
        setPatientData((prev) => ({ ...prev, reasonForConsultation: urlReason }));
      }
      const subsidyParam = params.get("subsidy") || params.get("initiative") || params.get("aid");
      if (subsidyParam === "financial-aid" || subsidyParam === "poor" || subsidyParam === "free" || subsidyParam === "charity") {
        setPatientData((prev) => ({ ...prev, isFinancialAid: true }));
      }
      if (subsidyParam === "father" || subsidyParam === "family-head" || subsidyParam === "true") {
        setPatientData((prev) => ({ ...prev, isFamilyHeadDiscount: true }));
      }
    }
  }, []);

  const isFirstRender = useRef(true);

  const scrollToForm = useCallback(() => {
    if (typeof window === "undefined") return;

    const performScroll = () => {
      const panel = document.getElementById("booking-step-panel");
      if (panel) {
        const navEl = document.querySelector(".site-nav");
        const navHeight = navEl ? navEl.getBoundingClientRect().height : 68;
        // Position top of form card comfortably right below the sticky navbar
        const targetY = panel.getBoundingClientRect().top + window.pageYOffset - (navHeight + 16);
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    performScroll();
    // Safety check after DOM mount to guarantee proper positioning
    setTimeout(performScroll, 60);
  }, []);

  const goToStep = useCallback((step: Step) => {
    setCurrentStep(step);
    scrollToForm();
  }, [scrollToForm]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    scrollToForm();
  }, [currentStep, scrollToForm]);

  return (
    <>
      <SiteNav />
      <main
        id="booking-main"
        style={{
          minHeight: "calc(100dvh - 60px)",
          background: "var(--color-ivory)",
          paddingBottom: "var(--space-4xl)",
        }}
      >
        {/* Page header */}
        <div
          style={{
            background: "var(--color-cream)",
            borderBottom: "1px solid var(--color-border-soft)",
            paddingBlock: "1.75rem",
          }}
        >
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  listStyle: "none",
                  fontSize: "0.8125rem",
                  color: "var(--color-charcoal-muted)",
                  marginBottom: "0.75rem",
                }}
              >
                <li>
                  <Link href="/" style={{ color: "var(--color-charcoal-soft)", textDecoration: "none" }}>{t.nav.home}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{t.nav.bookAppointment}</li>
              </ol>
            </nav>
            <h1 style={{ fontFamily: isTibetan ? "var(--font-tibetan)" : "var(--font-serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "var(--color-charcoal)", marginBottom: "0.25rem" }}>{t.booking.title}</h1>
            <p style={{ color: "var(--color-charcoal-soft)", fontSize: "0.9rem" }}>
              {isTibetan ? t.footer.doctorName : APP_CONFIG.doctor.name} · {isTibetan ? "ཐེངས་རེར་ ₹༧༥༠" : APP_CONFIG.consultationFeeDisplay} · {isTibetan ? "སྐར་མ་ ༢༠ རིང་ Google Meet བརྒྱུད" : `${APP_CONFIG.appointmentDurationMinutes} minutes via Google Meet`}
            </p>
          </div>
        </div>

        <div className="container" style={{ paddingTop: "2rem" }}>
          {/* Progress stepper */}
          <div aria-label="Booking progress" style={{ marginBottom: "2.5rem" }}>
            <div className="stepper" role="list">
              {[
  { label: isTibetan ? "ཚེས་གྲངས།" : "Date", step: 1 as Step },
  { label: isTibetan ? "དུས་ཚོད།" : "Time", step: 2 as Step },
  { label: isTibetan ? "ནད་པའི་གནས་ཚུལ།" : "Details", step: 3 as Step },
  { label: isTibetan ? "བསྐྱར་ཞིབ།" : "Review", step: 4 as Step },
  { label: isTibetan ? "ངེས་གཏན།" : "Confirmed", step: 5 as Step },
].map((s, i) => (
                <Fragment key={s.step}>
                  <div
                    className={cn(
                      "stepper-step",
                      currentStep === s.step && "active",
                      currentStep > s.step && "done"
                    )}
                    role="listitem"
                    aria-current={currentStep === s.step ? "step" : undefined}
                  >
                    <div className="stepper-circle" aria-hidden="true">
                      {currentStep > s.step ? (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        s.step
                      )}
                    </div>
                    <span className="stepper-label">{s.label}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={cn("stepper-line", currentStep > s.step && "done")}
                      aria-hidden="true"
                    />
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          {/* Step panels */}
          <div
            id="booking-step-panel"
            style={{ maxWidth: "720px", margin: "0 auto", scrollMarginTop: "85px" }}
          >
            {currentStep === 1 && (
              <StepDateSelect
                selectedDate={selectedDate}
                onDateSelect={(d) => {
                  setSelectedDate(d);
                  setSelectedSlot(null);
                }}
                onNext={() => goToStep(2)}
              />
            )}
            {currentStep === 2 && (
              <StepSlotSelect
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                onSlotSelect={setSelectedSlot}
                onBack={() => goToStep(1)}
                onNext={() => goToStep(3)}
              />
            )}
            {currentStep === 3 && (
              <StepPatientDetails
                data={patientData}
                onDataChange={setPatientData}
                onBack={() => goToStep(2)}
                onNext={() => goToStep(4)}
              />
            )}
            {currentStep === 4 && (
              <StepReview
                slot={selectedSlot!}
                patient={patientData}
                onBack={() => goToStep(3)}
                onCancelBooking={() => {
                  setSelectedSlot(null);
                  goToStep(1);
                }}
                onUpdatePatient={(key, val) =>
                  setPatientData((prev) => ({ ...prev, [key]: val }))
                }
                onConfirmed={(apt) => {
                  setConfirmedAppointment(apt);
                  goToStep(5);
                }}
              />
            )}
            {currentStep === 5 && confirmedAppointment && (
              <StepConfirmed
                appointment={confirmedAppointment}
                slot={selectedSlot!}
                patient={patientData}
              />
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

/* =========================================================
   STEP 1: DATE SELECT
   ========================================================= */
function StepDateSelect({ selectedDate, onDateSelect, onNext }: { selectedDate: string; onDateSelect: (d: string) => void; onNext: () => void; }) {
  const { t, isTibetan } = useLanguage();
  const [days, setDays] = useState<{ dateStr: string; label: string; subLabel: string; tibetanLabel: string; tibetanSubLabel: string; disabled: boolean; isOffDay?: boolean }[]>([]);

  useEffect(() => {
    // Generate next 14 days (excluding today if past 6 PM IST)
    const today = new Date();
    const istNow = new Date(
      today.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const istHour = istNow.getHours();
    const istMinute = istNow.getMinutes();

    const TIBETAN_DAYS = ["གཟའ་ཉི་མ", "གཟའ་ཟླ་བ", "གཟའ་མིག་དམར", "གཟའ་ལྷག་པ", "གཟའ་ཕུར་བུ", "གཟའ་པ་སངས", "གཟའ་སྤེན་པ"];
    const generatedDays: { dateStr: string; label: string; subLabel: string; tibetanLabel: string; tibetanSubLabel: string; disabled: boolean; isOffDay?: boolean }[] = [];

    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      const dateStr = d.toISOString().split("T")[0];
      const isToday = i === 0;
      const dayContext = new Date(`${dateStr}T12:00:00+05:30`);
      const isMonday = dayContext.getDay() === 1;
      const currentHHmm = `${String(istHour).padStart(2, "0")}:${String(istMinute).padStart(2, "0")}`;
      const allSlotsPassedToday = currentHHmm >= "20:10";
      const disabled = (isToday && allSlotsPassedToday) || isMonday;
      const label = isToday ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" });
      const subLabel = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      const tibetanLabel = isToday ? "དེ་རིང་" : TIBETAN_DAYS[dayContext.getDay()];
      const tibetanSubLabel = `ཚེས་ ${d.getDate()}`;
      generatedDays.push({ dateStr, label, subLabel, tibetanLabel, tibetanSubLabel, disabled, isOffDay: isMonday });
    }
    setDays(generatedDays);
  }, []);

  return (
    <div className="card card-padded">
      <h2 style={{ fontFamily: isTibetan ? "var(--font-tibetan)" : "var(--font-serif)", fontSize: "1.4rem", marginBottom: "0.375rem" }}>
        {isTibetan ? "ཚེས་གྲངས་འདེམས་པ།" : "Select a date"}
      </h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", marginBottom: "1.5rem" }}>
        {isTibetan ? "རྒྱ་གར་དུས་ཚོད་ (IST) གཞིར་བཟུང་སྨན་བཅོས་བསྟེན་གཏུག་ཚེས་གྲངས་འདེམས་རོགས། གཟའ་ཟླ་བ་སྨན་ཁང་ངལ་གསོ་ཡིན།" : "Select a date to view available time slots in Indian Standard Time (IST). Mondays are clinic weekly off."}
      </p>

      <div
        role="group"
        aria-label="Select appointment date"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(78px, 1fr))",
          gap: "0.5rem",
          marginBottom: "1.75rem",
        }}
      >
        {days.map(({ dateStr, label, subLabel, tibetanLabel, tibetanSubLabel, disabled, isOffDay }) => (
          <button
            key={dateStr}
            onClick={() => !disabled && onDateSelect(dateStr)}
            disabled={disabled}
            aria-pressed={selectedDate === dateStr}
            aria-label={`${label} ${subLabel}${isOffDay ? " (Weekly Off)" : ""}`} title={isOffDay ? "Doctor weekly off day" : undefined}
            style={{
              padding: "0.75rem 0.5rem",
              border: "1.5px solid",
              borderColor:
                selectedDate === dateStr
                  ? "var(--color-maroon)"
                  : "var(--color-border)",
              borderRadius: "var(--radius-md)",
              background:
                selectedDate === dateStr
                  ? "var(--color-maroon-muted)"
                  : "var(--color-cream)",
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.4 : 1,
              textAlign: "center",
              transition: "all var(--transition-fast)",
              minHeight: "64px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.125rem",
            }}
          >
            <span
              style={{
                fontFamily: isTibetan ? "var(--font-tibetan)" : undefined,
                fontSize: isTibetan ? "0.75rem" : "0.6875rem",
                fontWeight: 600,
                letterSpacing: isTibetan ? "0.02em" : "0.05em",
                textTransform: "uppercase",
                color:
                  selectedDate === dateStr
                    ? "var(--color-maroon)"
                    : "var(--color-charcoal-soft)",
              }}
            >
              {isTibetan ? tibetanLabel : label}
            </span>
            <span
              style={{
                fontFamily: isTibetan ? "var(--font-tibetan)" : undefined,
                fontSize: isTibetan ? "0.8125rem" : "0.875rem",
                fontWeight: 500,
                color:
                  selectedDate === dateStr
                    ? "var(--color-maroon)"
                    : "var(--color-charcoal)",
              }}
            >
              {isTibetan ? tibetanSubLabel : subLabel}
            </span>
          </button>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!selectedDate}
          id="step1-next"
        >
          {isTibetan ? "དུས་ཚོད་འདེམས་པར་མུ་མཐུད།" : "Continue to time selection"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   STEP 2: SLOT SELECT
   ========================================================= */
function StepSlotSelect({ selectedDate, selectedSlot, onSlotSelect, onBack, onNext }: { selectedDate: string; selectedSlot: SelectedSlot | null; onSlotSelect: (s: SelectedSlot) => void; onBack: () => void; onNext: () => void; }) {
  const { t, isTibetan } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [slotData, setSlotData] = useState<{
    slotTime: string;
    displayTime: string;
    available: boolean;
    reason?: string;
  }[]>([]);
  const [dayNotice, setDayNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setDayNotice(null);

    fetch(`/api/availability?date=${selectedDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.slots) {
          setSlotData(data.slots);
        }
        if (data.reason) {
          setDayNotice(data.reason);
        }
      })
      .catch((err) => {
        console.error("Availability fetch failed:", err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  const displayDate = formatDisplayDate(selectedDate, isTibetan);

  const slots = APP_CONFIG.slots;

  return (
    <div className="card card-padded">
      <button
        onClick={onBack}
        className="btn btn-ghost btn-sm"
        style={{ marginBottom: "1.25rem", padding: "0.375rem 0", gap: "0.375rem" }}
        aria-label="Go back to date selection"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        {isTibetan ? "ཕྱིར་ལོག" : "Back"}
      </button>

      <h2 style={{ fontFamily: isTibetan ? "var(--font-tibetan)" : "var(--font-serif)", fontSize: "1.4rem", marginBottom: "0.375rem" }}>
        {isTibetan ? "དུས་ཚོད་འདེམས་པ།" : "Select a time"}
      </h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", marginBottom: "1.5rem" }}>
        {displayDate} · {isTibetan ? "རྒྱ་གར་དུས་ཚོད་ (IST)" : "All times in IST (Asia/Kolkata)"}
      </p>

      {dayNotice && (
        <div
          style={{
            background: "var(--color-maroon-muted)",
            border: "1px solid rgba(123,45,62,0.2)",
            borderRadius: "var(--radius-md)",
            padding: "0.75rem 1rem",
            marginBottom: "1.25rem",
            fontSize: "0.8125rem",
            color: "var(--color-maroon)",
          }}
          role="alert"
        >
          {dayNotice}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--color-charcoal-soft)", fontSize: "0.875rem" }}>
          {isTibetan ? "དུས་ཚོད་སྟོང་པ་ཡོད་མེད་ལྟ་བཞིན་པ..." : "Checking live slot availability..."}
        </div>
      ) : (
        <div role="group" aria-label="Available time slots" style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.75rem" }}>
          {slots.map((slot) => {
            const isSelected = selectedSlot?.slotId === slot.id;
            const backendInfo = slotData.find((s) => s.slotTime === slot.id);
            const isAvailable = backendInfo ? backendInfo.available : true;
            const unavailableReason = backendInfo?.reason || "Slot unavailable";

            return (
              <button
                key={slot.id}
                className={cn("slot-btn", isSelected && "selected")}
                disabled={!isAvailable}
                style={{
                  opacity: isAvailable ? 1 : 0.5,
                  cursor: isAvailable ? "pointer" : "not-allowed",
                  borderColor: !isAvailable ? "var(--color-border-soft)" : undefined,
                }}
                onClick={() =>
                  isAvailable &&
                  onSlotSelect({
                    date: selectedDate,
                    slotId: slot.id,
                    slotLabel: slot.label,
                  })
                }
                aria-pressed={isSelected}
                aria-disabled={!isAvailable}
                id={`slot-${slot.id}`}
              >
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.1rem",
                      color: !isAvailable
                        ? "var(--color-charcoal-muted)"
                        : isSelected
                          ? "var(--color-maroon)"
                          : "var(--color-charcoal)",
                      fontWeight: 500,
                      marginBottom: "0.125rem",
                    }}
                  >
                    {slot.label} {!isAvailable && `(${unavailableReason})`}
                  </p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-muted)" }}>
                    {isTibetan ? "སྐར་མ་ ༢༠ རིང་གི་སྨན་བཅོས་བསྟེན་གཏུག · IST" : `${APP_CONFIG.appointmentDurationMinutes}-minute consultation · IST`}
                  </p>
                </div>
                {isSelected && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-maroon)" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
                {!isSelected && isAvailable && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-border)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!selectedSlot}
          id="step2-next"
        >
          {isTibetan ? "ནད་པའི་གནས་ཚུལ་སྐོང་བར་མུ་མཐུད།" : "Continue to your details"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   STEP 3: PATIENT DETAILS FORM
   ========================================================= */
function StepPatientDetails({ data, onDataChange, onBack, onNext }: { data: PatientFormData; onDataChange: (d: PatientFormData) => void; onBack: () => void; onNext: () => void; }) {
  const { t, isTibetan } = useLanguage();
  const [errors, setErrors] = useState<Partial<Record<keyof PatientFormData, string>>>({});

  const update = (field: keyof PatientFormData, value: any) => {
    onDataChange({ ...data, [field]: value });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2)
      newErrors.fullName = "Please enter your full name (at least 2 characters).";
    if (data.mobileNumber.trim() && !/^\+?[0-9\s\-]{7,15}$/.test(data.mobileNumber.replace(/\s/g, "")))
      newErrors.mobileNumber = "Please enter a valid mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.emailAddress))
      newErrors.emailAddress = "Please enter a valid email address.";
    const age = parseInt(data.age, 10);
    if (isNaN(age) || age < 1 || age > 120)
      newErrors.age = "Please enter a valid age (1–120).";
    if (data.reasonForConsultation.length > 500)
      newErrors.reasonForConsultation = "Reason must be 500 characters or fewer.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="card card-padded">
      <button
        onClick={onBack}
        className="btn btn-ghost btn-sm"
        style={{ marginBottom: "1.25rem", padding: "0.375rem 0", gap: "0.375rem" }}
        aria-label="Go back to time selection"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        {isTibetan ? "ཕྱིར་ལོག" : "Back"}
      </button>

      <h2 style={{ fontFamily: isTibetan ? "var(--font-tibetan)" : "var(--font-serif)", fontSize: "1.4rem", marginBottom: "0.375rem" }}>
        {isTibetan ? "ནད་པའི་གནས་ཚུལ།" : "Your details"}
      </h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", marginBottom: "1.75rem" }}>
        {isTibetan ? "* རྟགས་ཅན་རྣམས་ངེས་པར་དུ་སྐོང་དགོས།" : <>Fields marked <span style={{ color: "var(--color-maroon)" }}>*</span> are required.</>}
      </p>

      <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} noValidate>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Full name */}
          <div className="form-group">
            <label htmlFor="fullName" className="form-label form-label-required">
              {isTibetan ? "ནད་པའི་རུས་མིང་ཆ་ཚང་།" : "Full name"}
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              className={cn("form-input", errors.fullName && "form-input-error")}
              placeholder={isTibetan ? "དཔེར་ན། བསྟན་འཛིན་ནོར་བུ།" : "e.g. Tenzin Norbu"}
              value={data.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              maxLength={100}
              aria-required="true"
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <span id="fullName-error" className="form-error" role="alert">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Mobile number */}
          <div className="form-group">
            <label htmlFor="mobileNumber" className="form-label">
              {isTibetan ? "ཁ་པར་ཨང་གྲངས། (WhatsApp)" : "Mobile number"} <span style={{ fontSize: "0.8rem", color: "var(--color-charcoal-muted)", fontWeight: "normal" }}>({isTibetan ? "འདེམས་ཁ" : "Optional"})</span>
            </label>
            <input
              id="mobileNumber"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              className={cn("form-input", errors.mobileNumber && "form-input-error")}
              placeholder={isTibetan ? "+91 98765 43210 (འདེམས་ཁ)" : "+91 98765 43210 (Optional)"}
              value={data.mobileNumber}
              onChange={(e) => update("mobileNumber", e.target.value)}
              maxLength={20}
              aria-required="false"
              aria-describedby={errors.mobileNumber ? "mobileNumber-error" : undefined}
            />
            {errors.mobileNumber && (
              <span id="mobileNumber-error" className="form-error" role="alert">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {errors.mobileNumber}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="emailAddress" className="form-label form-label-required">
              {isTibetan ? "གློག་འཕྲིན་ཁ་བྱང་། (Email)" : "Email address"}
            </label>
            <input
              id="emailAddress"
              type="email"
              autoComplete="email"
              inputMode="email"
              className={cn("form-input", errors.emailAddress && "form-input-error")}
              placeholder="you@example.com"
              value={data.emailAddress}
              onChange={(e) => update("emailAddress", e.target.value)}
              maxLength={200}
              aria-required="true"
              aria-describedby="emailAddress-hint"
            />
            <span id="emailAddress-hint" className="form-hint">
              {t.booking.emailHint}
            </span>
            {errors.emailAddress && (
              <span className="form-error" role="alert">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {errors.emailAddress}
              </span>
            )}
          </div>

          {/* Age */}
          <div className="form-group">
            <label htmlFor="age" className="form-label form-label-required">
              {isTibetan ? "ལོ། (Age)" : "Age"}
            </label>
            <input
              id="age"
              type="number"
              inputMode="numeric"
              className={cn("form-input", errors.age && "form-input-error")}
              placeholder={isTibetan ? "དཔེར་ན། ༣༤" : "e.g. 34"}
              value={data.age}
              onChange={(e) => update("age", e.target.value)}
              min={1}
              max={120}
              aria-required="true"
              style={{ maxWidth: "120px" }}
            />
            {errors.age && (
              <span className="form-error" role="alert">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {errors.age}
              </span>
            )}
          </div>

          {/* Reason */}
          <div className="form-group">
            <label htmlFor="reasonForConsultation" className="form-label" style={{ marginBottom: "0.35rem" }}>
              {t.booking.symptoms} <span style={{ color: "var(--color-charcoal-muted)", fontWeight: 400 }}>({isTibetan ? "འདེམས་ཁ" : "optional"})</span>
            </label>

            {/* Quick Topic Chips from Clinical Expertise */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "0.625rem" }}>
              {(isTibetan ? [
                { label: "ལུས་ཡོངས་བརྟག་དཔྱད།", value: "Full Body Check-up" },
                { label: "མཆིན་ཚད་ / Hepatitis B", value: "Liver / Hepatitis B" },
                { label: "གཅིན་སྙི་དང་ཁྲག་ཤེད།", value: "Diabetes & BP" },
                { label: "ཕོ་བ་དང་རྒྱུ་མའི་ནད།", value: "Gastrointestinal / Digestion" },
                { label: "མཁལ་མའི་བདེ་ཐང་།", value: "Kidney Health" },
                { label: "གཤག་བཅོས་ལམ་སྟོན།", value: "Minor Surgical Opinion" },
                { label: "སྤྱིར་བཏང་སྨན་བཅོས།", value: "General Medical Care" },
                { label: "སྒྲ་རླབས་བརྟག་དཔྱད་ (USG)", value: "USG Report Review" },
                { label: "སྙིང་གི་བརྟག་དཔྱད་ (ECHO)", value: "ECHO Report Review" },
              ] : [
                { label: "Full Body Check-up", value: "Full Body Check-up" },
                { label: "Liver / Hepatitis B", value: "Liver / Hepatitis B" },
                { label: "Diabetes & BP", value: "Diabetes & BP" },
                { label: "Gastrointestinal / Digestion", value: "Gastrointestinal / Digestion" },
                { label: "Kidney Health", value: "Kidney Health" },
                { label: "Minor Surgical Opinion", value: "Minor Surgical Opinion" },
                { label: "General Medical Care", value: "General Medical Care" },
                { label: "USG Report Review", value: "USG Report Review" },
                { label: "ECHO Report Review", value: "ECHO Report Review" },
              ]).map((tItem) => {
                const topic = tItem.value;
                const chipLabel = tItem.label;
                const isSelected = data.reasonForConsultation.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        const cleaned = data.reasonForConsultation
                          .replace(topic, "")
                          .replace(/,\s*,/g, ",")
                          .replace(/^,\s*|,\s*$/g, "")
                          .trim();
                        update("reasonForConsultation", cleaned);
                      } else {
                        update(
                          "reasonForConsultation",
                          data.reasonForConsultation ? `${data.reasonForConsultation}, ${topic}` : topic
                        );
                      }
                    }}
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "var(--radius-full)",
                      border: isSelected ? "1px solid var(--color-maroon)" : "1px solid var(--color-border-soft)",
                      background: isSelected ? "var(--color-maroon-muted)" : "var(--color-cream)",
                      color: isSelected ? "var(--color-maroon)" : "var(--color-charcoal-mid)",
                      cursor: "pointer",
                      fontWeight: isSelected ? 600 : 500,
                      transition: "all 0.15s ease",
                    }}
                  >
                    {isSelected ? "✓ " : "+ "}
                    {chipLabel}
                  </button>
                );
              })}
            </div>

            <textarea
              id="reasonForConsultation"
              className="form-input"
              placeholder={t.booking.symptomsPlaceholder}
              value={data.reasonForConsultation}
              onChange={(e) => update("reasonForConsultation", e.target.value)}
              maxLength={500}
              rows={3}
              style={{ resize: "vertical", minHeight: "80px" }}
              aria-describedby="reason-hint"
            />
            <span id="reason-hint" className="form-hint" style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isTibetan ? "སྨན་པས་སྔོན་ཚུད་ནས་གྲ་སྒྲིག་གནང་རྒྱུར་ཕན་ཐོགས་ཡོད།" : "Helps the doctor prepare for your session."}</span>
              <span aria-live="polite">{data.reasonForConsultation.length}/500</span>
            </span>
            {errors.reasonForConsultation && (
              <span className="form-error" role="alert">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {errors.reasonForConsultation}
              </span>
            )}
          </div>

          {/* Medical Reports & Documents Preparation Reminder */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(255, 252, 246, 1) 0%, rgba(247, 242, 232, 0.9) 100%)",
              border: "1.5px solid var(--color-gold)",
              borderRadius: "var(--radius-md)",
              padding: "1rem 1.15rem",
              display: "flex",
              alignItems: "flex-start",
              gap: "0.85rem",
              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.04)",
            }}
            role="note"
            aria-label="Medical reports preparation reminder"
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "8px",
                background: "rgba(196, 127, 58, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-maroon)",
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                <strong style={{ color: "var(--color-charcoal)", fontSize: "0.9125rem", fontWeight: 700 }}>
                  {isTibetan ? "དྲན་སྐུལ།: སྨན་བཅོས་བརྟག་དཔྱད་ཡིག་ཆ་རྣམས་ཉར་ཚགས་གནང་རོགས།" : "Reminder: Keep Medical Reports & Documents Ready"}
                </strong>
                <span
                  style={{
                    background: "var(--color-maroon-muted)",
                    color: "var(--color-maroon)",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    padding: "0.15rem 0.5rem",
                    borderRadius: "999px",
                    letterSpacing: "0.03em",
                  }}
                >
                  PICTURE OR PDF
                </span>
              </div>
              <p style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", lineHeight: 1.55, margin: 0 }}>
                {isTibetan ? "སྔོན་མའི་ཁྲག་བརྟག་དང་། སྒྲ་རླབས་ (Ultrasound) སྨན་ཐོ་སོགས་ཁ་པར་རམ་གློག་ཀླད་ནང་པར་གསལ་པོའམ་ PDF ཐོག་གྲ་སྒྲིག་གནང་རོགས། སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་ལ་བསྟེན་གཏུག་སྐབས་ཐད་ཀར་སྟོན་ཆོག" : <>Please keep any previous lab reports, ultrasound / scan results, discharge summaries, or prescriptions ready on your phone or computer as a <strong>clear picture (photo) or PDF file</strong>. You can refer to or share them directly with Dr. Dhondup Tashi during your consultation.</>}
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--color-maroon)",
                    background: "var(--color-maroon-muted)",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid rgba(123, 45, 62, 0.15)",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  {isTibetan ? "པར། (JPG, PNG)" : "Picture / Photo (JPG, PNG)"}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#854D0E",
                    background: "#FEF9C3",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid #FDE047",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  {isTibetan ? "PDF ཡིག་ཆ།" : "PDF Document"}
                </span>
              </div>
            </div>
          </div>

          {/* Language preference */}
          <div className="form-group">
            <label htmlFor="preferredLanguage" className="form-label">
              {t.booking.language} <span style={{ color: "var(--color-charcoal-muted)", fontWeight: 400 }}>({isTibetan ? "འདེམས་ཁ" : "optional"})</span>
            </label>
            <select
              id="preferredLanguage"
              className="form-input"
              value={data.preferredLanguage}
              onChange={(e) => update("preferredLanguage", e.target.value as PatientFormData["preferredLanguage"])}
              aria-describedby="language-hint"
            >
              <option value="">{isTibetan ? "དམིགས་བསལ་མེད།" : "No preference"}</option>
              <option value="tibetan">{isTibetan ? "བོད་ཡིག (Tibetan)" : "Tibetan"}</option>
              <option value="english">{isTibetan ? "དབྱིན་ཇི། (English)" : "English"}</option>
              <option value="hindi">{isTibetan ? "ཧིན་དི། (Hindi)" : "Hindi"}</option>
              <option value="ladakhi">{isTibetan ? "ལ་དྭགས་སྐད། (Ladakhi)" : "Ladakhi"}</option>
              <option value="lahual_spiti">{isTibetan ? "ལ་ཧུལ་སྤི་ཏིའི་སྐད། (Lahaul-Spiti)" : "Lahaul-Spiti"}</option>
            </select>
            <span id="language-hint" className="form-hint">
              {isTibetan ? "སྨན་པར་བསྟེན་གཏུག་སྐབས་ཀྱི་སྐད་ཡིག་ (བོད་ཡིག དབྱིན་ཇི། ཧིན་དི། ལ་དྭགས་སྐད། ལ་ཧུལ་སྤི་ཏི) འདེམས་རོགས།" : "Choose your preferred language (Tibetan, English, Hindi, Ladakhi, or Lahaul-Spiti) for the doctor."}
            </span>
          </div>

          {/* Free Consultation for Financially Challenged / Poor */}
          <div
            onClick={() => update("isFinancialAid", !data.isFinancialAid)}
            className="booking-subsidy-card"
            style={{
              background: data.isFinancialAid ? "rgba(16, 185, 129, 0.08)" : "var(--color-cream)",
              border: `1.5px solid ${data.isFinancialAid ? "#059669" : "var(--color-border-soft)"}`,
              cursor: "pointer",
              marginBottom: "1rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
              <input
                id="isFinancialAid"
                type="checkbox"
                checked={data.isFinancialAid}
                onChange={(e) => update("isFinancialAid", e.target.checked)}
                style={{
                  marginTop: "0.2rem",
                  accentColor: "#059669",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
                onClick={(e) => e.stopPropagation()}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <label
                  htmlFor="isFinancialAid"
                  className="booking-subsidy-header"
                  style={{ cursor: "pointer", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}
                >
                  <span className="booking-subsidy-icon-badge" aria-hidden="true" style={{ background: "#D1FAE5", color: "#065F46" }}>
                    🤝
                  </span>
                  <span className="booking-subsidy-title" style={{ color: data.isFinancialAid ? "#065F46" : "var(--color-charcoal)" }}>
                    {t.booking.financialSupportBannerTitle}
                  </span>
                  <span className="booking-subsidy-badge" style={{ background: "#D1FAE5", color: "#065F46" }}>
                    {t.booking.financialSupportActiveBadge}
                  </span>
                </label>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", lineHeight: 1.5, margin: "0.25rem 0 0" }}>
                  {t.booking.financialSupportBannerDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Dr. Tashi's Family Head & Father Clinical Subsidy */}
          {APP_CONFIG.familyHeadSubsidy.enabled && (<div
            onClick={() => update("isFamilyHeadDiscount", !data.isFamilyHeadDiscount)}
            className="booking-subsidy-card"
            style={{
              background: data.isFamilyHeadDiscount ? "rgba(123, 45, 62, 0.05)" : "var(--color-cream)",
              border: `1.5px solid ${data.isFamilyHeadDiscount ? "var(--color-maroon)" : "var(--color-border-soft)"}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
              <input
                id="isFamilyHeadDiscount"
                type="checkbox"
                checked={data.isFamilyHeadDiscount}
                onChange={(e) => update("isFamilyHeadDiscount", e.target.checked)}
                style={{
                  marginTop: "0.2rem",
                  accentColor: "var(--color-maroon)",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
                onClick={(e) => e.stopPropagation()}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <label
                  htmlFor="isFamilyHeadDiscount"
                  className="booking-subsidy-header"
                  style={{ cursor: "pointer" }}
                >
                  <span className="booking-subsidy-icon-badge" aria-hidden="true">
                    <FamilyHeadIcon size={15} />
                  </span>
                  <span className="booking-subsidy-title">
                    {isTibetan ? "ཕའམ་ཁྱིམ་ཚང་གི་གཙོ་འཛིན་ལ་དུས་ཚོད་མངགས་ཉོ་གནང་གི་ཡོད་དམ།" : "Booking for a Father or Head of the Family?"}
                  </span>
                  <span className="booking-subsidy-badge">
                    {isTibetan ? "སྨན་པའི་རོགས་སྐྱོབ། · ₹༣༧༥" : `Clinical Subsidy · ${APP_CONFIG.familyHeadSubsidy.feeDisplay}`}
                  </span>
                </label>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", lineHeight: 1.5, margin: 0 }}>
                  {isTibetan ? "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་གི་ལོ་མང་ཉམས་མྱོང་ནང་ཕ་དང་ཁྱིམ་ཚང་གི་གཙོ་འཛིན་རྣམས་ཀྱིས་ནད་རྟགས་ཚབས་ཆེན་མ་ཆགས་བར་དུ་སྨན་པར་བསྟེན་གཏུག་ཕྱིར་འགྱངས་བྱེད་ཀྱི་ཡོད་པས། སྔོན་ཚུད་ནས་སྨན་བཅོས་བསྟེན་གཏུག་ཐུབ་ཆེད་རིན་གོང་གཅོག་འཕྲི་གནང་ཡོད།" : `In Dr. Dhondup Tashi’s years of practice, fathers and family heads frequently delay medical attention until symptoms become severe. To encourage early evaluation, this consultation is subsidized (${APP_CONFIG.familyHeadSubsidy.feeDisplay} instead of ${APP_CONFIG.consultationFeeDisplay}).`}
                </p>
              </div>
            </div>
          </div>)}
        </div>

        {/* Privacy notice */}
        <div
          style={{
            marginTop: "1.75rem",
            background: "var(--color-ivory-dark)",
            border: "1px solid var(--color-border-soft)",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.125rem",
            fontSize: "0.8125rem",
            color: "var(--color-charcoal-soft)",
            lineHeight: 1.65,
          }}
          role="note"
        >
          <strong style={{ color: "var(--color-charcoal)", display: "block", marginBottom: "0.375rem" }}>
            {isTibetan ? "གསང་རྒྱའི་གསལ་བཤད།" : "Privacy notice"}
          </strong>
          {isTibetan ? "ཁྱེད་ཀྱི་སྒེར་གྱི་གནས་ཚུལ་རྣམས་སྨན་བཅོས་བསྟེན་གཏུག་གི་ཞབས་ཞུ་སྒྲུབ་ཆེད་ཁོ་ནར་བཀོལ་རྒྱུ་ལས་གཞན་ལ་གཏན་ནས་མི་སྤྲོད། མུ་མཐུད་གནང་བ་དེས་ཆ་རྐྱེན་འདིར་མོས་མཐུན་ཡོད་པར་ངོས་འཛིན་བྱེད། " : "Your personal details are used only to process your appointment and deliver your consultation. We do not share your information with third parties except as required to operate this service. By proceeding, you consent to your details being used for this purpose. "}
          <Link href="/privacy" style={{ color: "var(--color-maroon)" }}>
            {isTibetan ? "གསང་རྒྱའི་སྲིད་བྱུས་ཀློག" : "Read our Privacy Policy"}
          </Link>
          .
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.5rem" }}>
          <button type="submit" className="btn btn-primary" id="step3-next" style={{ fontFamily: isTibetan ? "var(--font-tibetan)" : undefined }}>
            {isTibetan ? "བསྐྱར་ཞིབ་གནང་རྒྱུར་མུ་མཐུད།" : "Review appointment"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================================================
   STEP 4: REVIEW & PAY
   ========================================================= */
/* =========================================================
   STEP 4: REVIEW & PAY
   ========================================================= */
function StepReview({ slot, patient, onBack, onConfirmed, onCancelBooking, onUpdatePatient }: { slot: SelectedSlot; patient: PatientFormData; onBack: () => void; onConfirmed: (appointment: any) => void; onCancelBooking?: () => void; onUpdatePatient?: (key: keyof PatientFormData, val: any) => void; }) {
  const { t, isTibetan } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // UPI QR Payment States
  const [upiPaymentData, setUpiPaymentData] = useState<any>(null);
  const [submittingPaymentCheck, setSubmittingPaymentCheck] = useState(false);
  const [paymentCheckNotification, setPaymentCheckNotification] = useState<{
    message: string;
    alreadyRequested: boolean;
  } | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Exit / Cancel Reservation Modal States
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [preferNotToShareReason, setPreferNotToShareReason] = useState(false);
  const [cancellingReservation, setCancellingReservation] = useState(false);

  // 5-Minute Payment Window Timer State
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [isTimedOut, setIsTimedOut] = useState(false);

  // Free Consultation / Financial Hardship State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const isEffectiveFree = Boolean(patient.isFinancialAid) || appliedCoupon === "ARVINDREDDYCHARITY";

  useEffect(() => {
    if (!upiPaymentData) {
      setRemainingSeconds(300);
      setIsTimedOut(false);
      return;
    }

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [upiPaymentData]);

  useEffect(() => {
    if (upiPaymentData && remainingSeconds === 0 && !isTimedOut) {
      setIsTimedOut(true);
      const appointmentId = upiPaymentData.appointmentId;
      if (appointmentId) {
        fetch(`/api/appointments/${appointmentId}/cancel`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: "Payment window timed out (5 minutes)" }),
        }).catch((err) => console.warn("Timeout auto-cancel warning:", err));
      }
    }
  }, [remainingSeconds, upiPaymentData, isTimedOut]);

  // Auto-scroll up to the top of the QR payment step smoothly below navbar
  useEffect(() => {
    if (upiPaymentData) {
      const scrollUpToQr = () => {
        const panel = document.getElementById("upi-payment-panel") || document.getElementById("booking-step-panel");
        if (panel) {
          const navEl = document.querySelector(".site-nav");
          const navHeight = navEl ? navEl.getBoundingClientRect().height : 68;
          const targetY = panel.getBoundingClientRect().top + window.pageYOffset - (navHeight + 16);
          window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };

      scrollUpToQr();
      const t1 = setTimeout(scrollUpToQr, 60);
      const t2 = setTimeout(scrollUpToQr, 180);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [upiPaymentData]);

  const handleBackFromQr = () => {
    setUpiPaymentData(null);
    setErrorMsg(null);
    setPaymentCheckNotification(null);
    setTimeout(() => {
      const panel = document.getElementById("booking-step-panel");
      if (panel) {
        const navEl = document.querySelector(".site-nav");
        const navHeight = navEl ? navEl.getBoundingClientRect().height : 68;
        const targetY = panel.getBoundingClientRect().top + window.pageYOffset - (navHeight + 16);
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    }, 50);
  };

  const handleOpenUpiApp = (app: "gpay" | "phonepe" | "paytm" | "generic") => {
    if (!upiPaymentData) return;
    const query = upiPaymentData.upiQuery || (upiPaymentData.upiUri ? upiPaymentData.upiUri.replace("upi://pay?", "") : "");
    const isAndroid = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);

    let targetUrl = "";
    if (app === "gpay") {
      targetUrl = isAndroid
        ? `intent://pay?${query}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`
        : (upiPaymentData.gpayUri || `gpay://upi/pay?${query}`);
    } else if (app === "phonepe") {
      targetUrl = isAndroid
        ? `intent://pay?${query}#Intent;scheme=upi;package=com.phonepe.app;end`
        : (upiPaymentData.phonepeUri || `phonepe://pay?${query}`);
    } else if (app === "paytm") {
      targetUrl = isAndroid
        ? `intent://pay?${query}#Intent;scheme=upi;package=net.one97.paytm;end`
        : (upiPaymentData.paytmUri || `paytmmp://pay?${query}`);
    } else {
      targetUrl = upiPaymentData.upiUri || `upi://pay?${query}`;
    }

    window.location.href = targetUrl;
  };

  const handleConfirmExitAndCancel = async () => {
    setCancellingReservation(true);
    const appointmentId = upiPaymentData?.appointmentId;
    const finalReason = preferNotToShareReason
      ? "Patient opted not to share a reason"
      : cancelReason.trim() || "Patient exited during UPI QR payment";

    try {
      if (appointmentId) {
        await fetch(`/api/appointments/${appointmentId}/cancel`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: finalReason }),
        });
      }
    } catch (err) {
      console.warn("Cancel appointment request warning:", err);
    } finally {
      setCancellingReservation(false);
      setShowCancelModal(false);
      setUpiPaymentData(null);
      if (onCancelBooking) {
        onCancelBooking();
      } else {
        onBack();
      }
    }
  };

  const handleProceedToPayment = async (overrideCoupon?: string) => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const activeCoupon = overrideCoupon || appliedCoupon || undefined;
      // 1. Hold slot
      const holdRes = await fetch("/api/appointments/hold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: patient.fullName,
          email: patient.emailAddress,
          phone: patient.mobileNumber,
          age: parseInt(patient.age, 10),
          reason: patient.reasonForConsultation || "",
          language: formatPatientLanguage(patient.preferredLanguage, isTibetan),
          appointmentDate: slot.date,
          slotTime: slot.slotId,
          isFamilyHeadDiscount: !!patient.isFamilyHeadDiscount,
          isFinancialAid: !!patient.isFinancialAid,
          couponCode: activeCoupon,
        }),
      });

      const holdData = await holdRes.json();
      if (!holdRes.ok) {
        setErrorMsg(holdData.error || "Failed to reserve slot. Please choose another time.");
        return;
      }

      // 1st Free Consultation: Immediate confirmation without payment!
      if (holdData.isFirstFree && holdData.appointment) {
        onConfirmed(holdData.appointment);
        return;
      }

      const appointmentId = holdData.appointmentId;

      // 2. Direct verified UPI QR flow
      if (APP_CONFIG.payment.mode === "upi_qr") {
        const upiRes = await fetch("/api/payments/upi-qr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ appointmentId }),
        });

        const upiData = await upiRes.json();
        if (!upiRes.ok || !upiData.success) {
          setErrorMsg(upiData.error || "Failed to generate UPI payment QR code.");
          return;
        }

        setUpiPaymentData({
          ...upiData,
          appointmentId,
          bookingToken: holdData.bookingToken,
          bookingRef: holdData.bookingRef || upiData.bookingRef,
        });
        return;
      }

      // 3. Fallback Razorpay flow
      const orderRes = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointmentId }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setErrorMsg(orderData.error || "Could not initialize payment order.");
        return;
      }

      // Handle Development Mock Mode
      if (orderData.developmentMock) {
        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            appointmentId,
            razorpayOrderId: orderData.orderId,
            razorpayPaymentId: `pay_mock_${Date.now()}`,
            razorpaySignature: "mock_signature",
            appointmentDate: slot.date,
            slotTime: slot.slotId,
            patientName: patient.fullName,
            patientEmail: patient.emailAddress,
          }),
        });

        const verifyData = await verifyRes.json();
        if (verifyData.success) {
          onConfirmed(verifyData.appointment);
        } else {
          setErrorMsg(verifyData.error || "Payment verification failed.");
        }
        return;
      }

      // Load official Razorpay Checkout SDK
      const scriptLoaded = await new Promise<boolean>((resolve) => {
        if (typeof window === "undefined") return resolve(false);
        if ((window as any).Razorpay) return resolve(true);
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });

      if (!scriptLoaded) {
        setErrorMsg("Failed to load Razorpay payment gateway. Please check your network connection.");
        return;
      }

      const rzp = new (window as any).Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: APP_CONFIG.doctor.name,
        description: `Online Medical Consultation (${APP_CONFIG.appointmentDurationMinutes} mins)`,
        order_id: orderData.orderId,
        prefill: {
          name: patient.fullName,
          email: patient.emailAddress,
          contact: patient.mobileNumber,
        },
        theme: {
          color: "#7B2D3E",
        },
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                appointmentId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                appointmentDate: slot.date,
                slotTime: slot.slotId,
                patientName: patient.fullName,
                patientEmail: patient.emailAddress,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              onConfirmed(verifyData.appointment);
            } else {
              setErrorMsg(verifyData.error || "Payment signature verification failed.");
            }
          } catch {
            setErrorMsg("Payment verification error. Please contact clinic support with your transaction reference.");
          }
        },
        modal: {
          ondismiss: function () {
            setErrorMsg("Payment cancelled. You can retry payment or choose another appointment time.");
          },
        },
      });

      rzp.on("payment.failed", function (response: any) {
        const errorDesc = response.error?.description || response.error?.reason || "Transaction was declined.";
        setErrorMsg(`Payment failed: ${errorDesc} (Reason: ${response.error?.code || "FAILED"})`);
      });

      rzp.open();
    } catch {
      setErrorMsg("Network connection error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompletedPayment = async () => {
    if (!upiPaymentData?.appointmentId || !upiPaymentData?.bookingToken) return;
    setSubmittingPaymentCheck(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/payments/request-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentId: upiPaymentData.appointmentId,
          bookingToken: upiPaymentData.bookingToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not complete booking confirmation. Please try again.");
        return;
      }

      if (data.success && data.appointment) {
        onConfirmed(data.appointment);
        return;
      }

      setPaymentCheckNotification({
        message: data.message,
        alreadyRequested: !!data.alreadyRequested,
      });
    } catch {
      setErrorMsg("Network error connecting to clinic server. Please try again.");
    } finally {
      setSubmittingPaymentCheck(false);
    }
  };

  const displayDate = formatDisplayDate(slot.date, isTibetan);
  const displayDateLegacy = new Date(slot.date + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const reviewRows = [
    { label: "Date", value: displayDate },
    { label: "Time", value: `${slot.slotLabel} IST` },
    { label: "Duration", value: `${APP_CONFIG.appointmentDurationMinutes} minutes` },
    { label: "Format", value: "Online via Google Meet" },
    ...(patient.isFinancialAid
      ? [
          { label: "Standard fee", value: APP_CONFIG.consultationFeeDisplay },
          {
            label: "Community Care (100% Off)",
            value: (
              <span style={{ color: "#065F46", fontWeight: 600 }}>
                -{APP_CONFIG.consultationFeeDisplay} (Waived for Financial Hardship)
              </span>
            ),
          },
          {
            label: "Total payable",
            value: (
              <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#065F46" }}>
                FREE (₹0)
              </span>
            ),
          },
        ]
      : appliedCoupon === "ARVINDREDDYCHARITY"
      ? [
          { label: "Standard fee", value: APP_CONFIG.consultationFeeDisplay },
          {
            label: "Arvind Reddy Charity (100% Off)",
            value: (
              <span style={{ color: "#065F46", fontWeight: 600 }}>
                -{APP_CONFIG.consultationFeeDisplay} (Fully Sponsored by Arvind Reddy Charity)
              </span>
            ),
          },
          {
            label: "Total payable",
            value: (
              <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#065F46" }}>
                FREE (₹0)
              </span>
            ),
          },
        ]
      : patient.isFamilyHeadDiscount
        ? [
          { label: "Standard fee", value: APP_CONFIG.consultationFeeDisplay },
          {
            label: "Family Head Subsidy (50%)",
            value: (
              <span style={{ color: "var(--color-maroon)", fontWeight: 600 }}>
                -{APP_CONFIG.familyHeadSubsidy.feeDisplay} (Dr. Tashi Community Initiative)
              </span>
            ),
          },
          {
            label: "Total payable",
            value: (
              <span style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--color-maroon)" }}>
                {APP_CONFIG.familyHeadSubsidy.feeDisplay}
              </span>
            ),
          },
        ]
        : [{ label: "Consultation fee", value: APP_CONFIG.consultationFeeDisplay }]),
    { label: "Patient name", value: patient.fullName },
    ...(patient.mobileNumber ? [{ label: "Mobile", value: patient.mobileNumber }] : []),
    { label: "Email", value: patient.emailAddress },
    { label: "Age", value: patient.age },
    ...(patient.preferredLanguage
      ? [{ label: "Preferred language", value: formatPatientLanguage(patient.preferredLanguage) }]
      : []),
    ...(patient.reasonForConsultation
      ? [{ label: "Reason", value: patient.reasonForConsultation }]
      : []),
  ];

  // Render UPI QR Payment View if QR code is ready
  if (upiPaymentData) {
    if (isTimedOut) {
      return (
        <div
          className="card card-padded"
          style={{ marginBottom: "1.25rem", textAlign: "center", padding: "3rem 1.5rem" }}
          id="upi-payment-panel"
        >
          <div style={{ fontSize: "2.75rem", marginBottom: "0.75rem" }}>⏳</div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", color: "var(--color-charcoal)", marginBottom: "0.5rem" }}>
            Reservation Window Expired
          </h2>
          <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", maxWidth: "440px", margin: "0 auto 1.5rem", lineHeight: 1.5 }}>
            Your 5-minute reservation window has ended and your temporary slot hold has been released. You can select another available slot whenever you are ready.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsTimedOut(false);
              setUpiPaymentData(null);
              if (onCancelBooking) {
                onCancelBooking();
              } else {
                onBack();
              }
            }}
            className="btn btn-primary"
            style={{ margin: "0 auto", justifyContent: "center" }}
          >
            Select an Available Slot →
          </button>
        </div>
      );
    }

    return (
      <div className="card card-padded" style={{ marginBottom: "1.25rem" }} id="upi-payment-panel">
        <button
          onClick={handleBackFromQr}
          className="btn btn-ghost btn-sm"
          style={{ marginBottom: "1.25rem", padding: "0.375rem 0", gap: "0.375rem" }}
          aria-label="Back to appointment review"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          {isTibetan ? "ཕྱིར་ལོག" : "Back to Details"}
        </button>

        <div style={{ textAlign: "center", marginBottom: "1.25rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(123,45,62,0.08)",
              color: "var(--color-maroon)",
              padding: "0.35rem 0.85rem",
              borderRadius: "999px",
              fontSize: "0.8125rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}
          >
            <span>{isTibetan ? "དངུལ་སྤྲོད་ཐབས་ལམ།: གཞུང་འབྲེལ་ UPI QR" : "Payment Method: Official UPI QR"}</span>
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.6rem", color: "var(--color-charcoal)", margin: "0 0 0.35rem" }}>
            {isTibetan ? "QR བཤེར་འབེབས་ཀྱིས་དངུལ་སྤྲོད་གནང་རོགས།" : "Scan QR to Authorize Payment"}
          </h2>
          <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", maxWidth: "520px", margin: "0 auto 1rem" }}>
            {isTibetan ? "Google Pay, PhonePe, Paytm, BHIM སོགས་ UPI མཉེན་ཆས་གང་རུང་བརྒྱུད་ QR བཤེར་འབེབས་ཀྱིས་སྨན་བཅོས་རིན་དངུལ་སྤྲོད་གནང་རོགས།" : "Scan with any UPI app (Google Pay, PhonePe, Paytm, BHIM, or Mobile Banking) to complete your consultation fee."}
          </p>

          {/* 5-Minute Live Countdown Timer */}
          <div
            style={{
              maxWidth: "420px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: remainingSeconds < 60 ? "#FFEBEE" : "var(--color-cream-soft)",
              border: remainingSeconds < 60 ? "1px solid #FFCDD2" : "1px solid var(--color-border-soft)",
              borderRadius: "var(--radius-md)",
              padding: "0.55rem 0.95rem",
              color: remainingSeconds < 60 ? "#C62828" : "var(--color-charcoal)",
              fontSize: "0.8125rem",
              fontWeight: 500,
            }}
            role="timer"
            aria-live="polite"
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span>⏱️</span>
              <span>{isTibetan ? (remainingSeconds < 60 ? "དུས་ཚོད་རྫོགས་ལ་ཉེ།:" : "དངུལ་སྤྲོད་བྱེད་ཡུན།:") : (remainingSeconds < 60 ? "Expiring soon: Complete in" : "Time remaining to complete:")}</span>
            </span>
            <strong style={{ fontFamily: "monospace", fontSize: "1.05rem", color: remainingSeconds < 60 ? "#C62828" : "var(--color-maroon)" }}>
              {Math.floor(remainingSeconds / 60)}:{String(remainingSeconds % 60).padStart(2, "0")}
            </strong>
          </div>
        </div>

        {/* QR Code & Recipient Info Container */}
        <div
          style={{
            background: "var(--color-cream)",
            border: "1.5px solid var(--color-border-soft)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem 1.25rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.25rem",
            marginBottom: "1.5rem",
          }}
        >
          {/* Appointment & Doctor Summary Box */}
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              padding: "0.95rem 1.15rem",
              background: "#FFFFFF",
              border: "1px solid var(--color-border-soft)",
              borderRadius: "var(--radius-md)",
              display: "flex",
              flexDirection: "column",
              gap: "0.6rem",
              fontSize: "0.85rem",
              boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <span style={{ color: "var(--color-charcoal-muted)", fontSize: "0.8rem", flexShrink: 0, minWidth: "95px" }}>
                Doctor
              </span>
              <strong style={{ color: "var(--color-charcoal)", textAlign: "right", fontSize: "0.875rem" }}>
                Dr. Dhondup Tashi
              </strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1.25rem",
                paddingTop: "0.5rem",
                borderTop: "1px dashed var(--color-border-soft)",
              }}
            >
              <span
                style={{
                  color: "var(--color-charcoal-muted)",
                  fontSize: "0.8rem",
                  flexShrink: 0,
                  minWidth: "95px",
                  paddingTop: "0.1rem",
                }}
              >
                Appointment
              </span>
              <div style={{ textAlign: "right", flex: 1, minWidth: 0 }}>
                <strong
                  style={{
                    color: "var(--color-maroon)",
                    display: "block",
                    lineHeight: 1.35,
                    fontSize: "0.875rem",
                    wordBreak: "break-word",
                  }}
                >
                  {displayDate}
                </strong>
                <span
                  style={{
                    color: "var(--color-maroon)",
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    display: "inline-block",
                    marginTop: "0.15rem",
                  }}
                >
                  {slot.slotLabel} IST
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
                paddingTop: "0.5rem",
                borderTop: "1px dashed var(--color-border-soft)",
              }}
            >
              <span style={{ color: "var(--color-charcoal-muted)", fontSize: "0.8rem", flexShrink: 0, minWidth: "95px" }}>
                Consultation Fee
              </span>
              <strong style={{ color: "var(--color-maroon)", fontSize: "1.15rem", textAlign: "right" }}>
                {upiPaymentData.amountFormatted || `₹${upiPaymentData.amount}`}
              </strong>
            </div>
          </div>

          {/* QR Code Image */}
          <div
            style={{
              background: "#FFFFFF",
              padding: "1rem",
              borderRadius: "var(--radius-md)",
              border: "1.5px solid var(--color-border-soft)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={upiPaymentData.qrCodeDataUrl}
              alt="UPI Payment QR Code"
              width={240}
              height={240}
              style={{ display: "block", maxWidth: "100%", height: "auto" }}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", marginTop: "0.5rem" }}>
              {isTibetan ? "UPI མཉེན་ཆས་གང་རུང་བརྒྱུད་བཤེར་འབེབས་གནང་རོགས" : "Scan with any UPI App"}
            </span>
          </div>

          {/* {isTibetan ? "ངེས་གཏན་ཡོད་པའི་རྩིས་ཐེམ།" : "Verified Recipient"} Box */}
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              background: "#FFFFFF",
              border: "1px solid var(--color-border-soft)",
              borderRadius: "var(--radius-md)",
              padding: "1rem 1.15rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.55rem",
              fontSize: "0.875rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <span style={{ color: "var(--color-charcoal-muted)", fontSize: "0.8125rem", flexShrink: 0, minWidth: "115px" }}>
                Verified Recipient
              </span>
              <span style={{ fontWeight: 600, color: "var(--color-charcoal)", display: "flex", alignItems: "center", gap: "0.3rem", textAlign: "right" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#2E7D32" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                {upiPaymentData.recipientName}
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", paddingTop: "0.4rem", borderTop: "1px dashed var(--color-border-soft)" }}>
              <span style={{ color: "var(--color-charcoal-muted)", fontSize: "0.8125rem", flexShrink: 0, minWidth: "115px" }}>
                UPI ID (VPA)
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                <code style={{ fontFamily: "monospace", fontWeight: 600, color: "var(--color-maroon)", fontSize: "0.875rem", wordBreak: "break-all" }}>
                  {upiPaymentData.vpa}
                </code>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(upiPaymentData.vpa);
                    setCopiedUpi(true);
                    setTimeout(() => setCopiedUpi(false), 2000);
                  }}
                  className="btn btn-ghost btn-sm"
                  style={{ padding: "0.2rem 0.5rem", fontSize: "0.75rem", flexShrink: 0 }}
                  aria-label="Copy UPI ID"
                >
                  {copiedUpi ? "Copied! ✓" : "Copy"}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", paddingTop: "0.4rem", borderTop: "1px dashed var(--color-border-soft)" }}>
              <span style={{ color: "var(--color-charcoal-muted)", fontSize: "0.8125rem", flexShrink: 0, minWidth: "115px" }}>
                {isTibetan ? "མངགས་ཉོའི་ཨང་གྲངས།" : "Booking Reference"}
              </span>
              <span style={{ fontFamily: "monospace", fontWeight: 600, color: "var(--color-charcoal)", fontSize: "0.8125rem", textAlign: "right" }}>
                {upiPaymentData.bookingRef || upiPaymentData.appointmentId?.slice(0, 8).toUpperCase()}
              </span>
            </div>
          </div>

          {/* 1-Tap App Deep Links for Mobile Devices */}
          {upiPaymentData.upiUri && (
            <div
              style={{
                width: "100%",
                maxWidth: "420px",
                background: "var(--color-cream)",
                border: "1px solid var(--color-border-soft)",
                borderRadius: "var(--radius-md)",
                padding: "0.875rem 1rem",
              }}
            >
              <div
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--color-charcoal)",
                  marginBottom: "0.625rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>📱 Paying on this phone?</span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", fontWeight: 400 }}>
                  Tap app to open directly
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "0.5rem",
                  marginBottom: "0.625rem",
                }}
              >
                {/* Google Pay */}
                <button
                  type="button"
                  onClick={() => handleOpenUpiApp("gpay")}
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.2rem",
                    padding: "0.55rem 0.25rem",
                    background: "#FFFFFF",
                    border: "1.5px solid #E2E8F0",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                  }}
                  id="pay-gpay-btn"
                  title="Pay with Google Pay"
                >
                  <span style={{ fontWeight: 800, fontSize: "0.9rem", letterSpacing: "-0.02em" }}>
                    <span style={{ color: "#4285F4" }}>G</span>
                    <span style={{ color: "#EA4335" }}>P</span>
                    <span style={{ color: "#FBBC05" }}>a</span>
                    <span style={{ color: "#34A853" }}>y</span>
                  </span>
                  <span style={{ fontSize: "0.6875rem", color: "var(--color-charcoal-soft)", fontWeight: 500 }}>
                    Google Pay
                  </span>
                </button>

                {/* PhonePe */}
                <button
                  type="button"
                  onClick={() => handleOpenUpiApp("phonepe")}
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.2rem",
                    padding: "0.55rem 0.25rem",
                    background: "#FFFFFF",
                    border: "1.5px solid #E2E8F0",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                  }}
                  id="pay-phonepe-btn"
                  title="Pay with PhonePe"
                >
                  <span style={{ fontWeight: 800, fontSize: "0.9rem", color: "#5F259F" }}>
                    PhonePe
                  </span>
                  <span style={{ fontSize: "0.6875rem", color: "var(--color-charcoal-soft)", fontWeight: 500 }}>
                    PhonePe
                  </span>
                </button>

                {/* Paytm */}
                <button
                  type="button"
                  onClick={() => handleOpenUpiApp("paytm")}
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.2rem",
                    padding: "0.55rem 0.25rem",
                    background: "#FFFFFF",
                    border: "1.5px solid #E2E8F0",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                  }}
                  id="pay-paytm-btn"
                  title="Pay with Paytm"
                >
                  <span style={{ fontWeight: 800, fontSize: "0.9rem", color: "#002970" }}>
                    Pay<span style={{ color: "#00BAF2" }}>tm</span>
                  </span>
                  <span style={{ fontSize: "0.6875rem", color: "var(--color-charcoal-soft)", fontWeight: 500 }}>
                    Paytm
                  </span>
                </button>
              </div>

              {/* Any Other UPI App */}
              <button
                type="button"
                onClick={() => handleOpenUpiApp("generic")}
                className="btn btn-ghost btn-sm"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  width: "100%",
                  fontSize: "0.75rem",
                  padding: "0.4rem",
                  color: "var(--color-maroon)",
                  fontWeight: 600,
                  border: "1px dashed rgba(123, 45, 62, 0.25)",
                  borderRadius: "6px",
                  background: "rgba(123, 45, 62, 0.03)",
                }}
                id="pay-other-upi-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
                Other UPI App (BHIM, WhatsApp, Cred, Bank) →
              </button>
            </div>
          )}

          {/* Verification Notice / Safety Alert */}
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              background: "#FFF8E1",
              border: "1px solid #FFE082",
              borderRadius: "var(--radius-md)",
              padding: "0.75rem 1rem",
              fontSize: "0.8125rem",
              color: "#8D6E63",
              lineHeight: 1.5,
              display: "flex",
              gap: "0.5rem",
              alignItems: "flex-start",
            }}
          >
            <span style={{ fontSize: "1rem", lineHeight: 1 }}>⚠️</span>
            <div>
              <strong style={{ color: "#5D4037" }}>Important Patient Notice:</strong> Please confirm in your UPI app that the recipient name appears as <strong>{upiPaymentData.recipientName}</strong> and the amount is exactly <strong>{upiPaymentData.amountFormatted || `₹${upiPaymentData.amount}`}</strong> before authorizing payment.
            </div>
          </div>
        </div>

        {/* Patient Action: "{isTibetan ? "ངས་དངུལ་སྤྲད་ཟིན།" : "I've completed the payment"}" and "Exit or Cancel" */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1.5px solid var(--color-border-soft)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem",
            marginBottom: "1.25rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span
              style={{
                background: "var(--color-maroon)",
                color: "#FFFFFF",
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 700,
              }}
            >
              2
            </span>
            <h3 style={{ fontSize: "0.95rem", fontWeight: 700, margin: 0, color: "var(--color-charcoal)" }}>
              {isTibetan ? "གོ་རིམ་ ༢: དངུལ་སྤྲོད་གཏན་འཁེལ་གྱིས་དུས་ཚོད་མཇུག་སྒྲིལ་བ།" : "Step 2: Confirm Payment & Complete Booking"}
            </h3>
          </div>
          <p style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0 0 1rem" }}>
            {isTibetan ? "ཁྱེད་ཀྱི་ UPI མཉེན་ཆས་ནང་དངུལ་སྤྲོད་གྲུབ་རྗེས་གཤམ་གྱི་མཐེབ་ཐོག་མནན་ནས་དུས་ཚོད་ངེས་གཏན་དང་ Google Meet ཐད་སྦྲེལ་ལམ་སེང་ལེན་རོགས།" : "Once you have authorized the consultation fee in your UPI app, tap below to immediately confirm your appointment and receive your Google Meet consultation room link."}
          </p>

          <button
            type="button"
            onClick={handleCompletedPayment}
            disabled={submittingPaymentCheck}
            className="btn btn-primary btn-lg"
            id="completed-payment-btn"
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "0.9rem 1.25rem",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            {submittingPaymentCheck ? (
              isTibetan ? "དུས་ཚོད་ངེས་གཏན་བྱེད་བཞིན་པ..." : "Confirming consultation..."
            ) : (
              isTibetan ? "ངས་དངུལ་སྤྲད་ཟིན།" : "I've completed the payment"
            )}
          </button>

          {/* Secondary Action: {isTibetan ? "ཕྱིར་འཐེན་ནམ་དུས་ཚོད་མེད་པར་བཟོ་བ།" : "Exit or Cancel Reservation"} */}
          <div style={{ marginTop: "1rem", textAlign: "center", borderTop: "1px dashed var(--color-border-soft)", paddingTop: "0.85rem" }}>
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="btn btn-ghost btn-sm"
              id="exit-cancel-reservation-btn"
              style={{
                color: "#78716C",
                fontSize: "0.85rem",
                padding: "0.4rem 0.85rem",
                gap: "0.4rem",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              Exit or Cancel Reservation
            </button>
          </div>

          {paymentCheckNotification && (
            <div
              style={{
                marginTop: "1rem",
                background: paymentCheckNotification.alreadyRequested
                  ? "#FFF8E1"
                  : "#E8F5E9",
                border: `1.5px solid ${paymentCheckNotification.alreadyRequested
                  ? "#FFE082"
                  : "#A5D6A7"
                  }`,
                borderRadius: "var(--radius-sm)",
                padding: "0.85rem 1rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
              role="status"
              aria-live="polite"
              id="payment-notification-banner"
            >
              <span style={{ fontSize: "1.25rem", lineHeight: 1 }}>
                {paymentCheckNotification.alreadyRequested ? "ℹ️" : "✓"}
              </span>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: paymentCheckNotification.alreadyRequested
                      ? "#8D6E63"
                      : "#2E7D32",
                    lineHeight: 1.45,
                  }}
                >
                  {paymentCheckNotification.message}
                </p>
                <div style={{ marginTop: "0.65rem" }}>
                  <button
                    type="button"
                    onClick={() =>
                      onConfirmed({
                        id: upiPaymentData.appointmentId,
                        bookingRef: upiPaymentData.bookingRef,
                        isManualUpi: true,
                        consultation_fee: upiPaymentData.amount,
                      })
                    }
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: "0.75rem", padding: "0.35rem 0.75rem" }}
                  >
                    View Reservation Status →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--color-charcoal-muted)", margin: 0 }}>
          🔒 Privacy guarantee: No medical conditions, phone numbers, or diagnosis details are shared in UPI payment strings.
        </p>

        {/* Exit / Cancel Reservation Modal Dialog */}
        {showCancelModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(3px)",
              WebkitBackdropFilter: "blur(3px)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget && !cancellingReservation) {
                setShowCancelModal(false);
              }
            }}
          >
            <div
              className="card"
              style={{
                width: "100%",
                maxWidth: "460px",
                background: "#FFFFFF",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
                boxShadow: "0 20px 45px -10px rgba(0,0,0,0.25)",
                border: "1px solid var(--color-border-soft)",
                animation: "modalPop 0.22s ease-out",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "rgba(123, 45, 62, 0.08)",
                      color: "var(--color-maroon)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <h3
                    id="cancel-modal-title"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.2rem",
                      color: "var(--color-charcoal)",
                      margin: 0,
                    }}
                  >
                    Exit or Cancel Reservation
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => !cancellingReservation && setShowCancelModal(false)}
                  disabled={cancellingReservation}
                  aria-label="Close dialog"
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--color-charcoal-muted)",
                    padding: "0.25rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "4px",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", lineHeight: 1.5, margin: "0 0 1rem" }}>
                Exiting will release your reserved appointment slot for{" "}
                <strong>{displayDate} at {slot.slotLabel}</strong> so another patient can book.
              </p>

              <div style={{ marginBottom: "1rem" }}>
                <label
                  htmlFor="cancel-reason-input"
                  style={{
                    display: "block",
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    color: "var(--color-charcoal)",
                    marginBottom: "0.35rem",
                  }}
                >
                  Reason for cancellation <span style={{ fontWeight: 400, color: "var(--color-charcoal-muted)" }}>(optional)</span>
                </label>
                <textarea
                  id="cancel-reason-input"
                  className="form-input"
                  rows={3}
                  placeholder="Let us know why (e.g., need another date, UPI issue, change of plan)..."
                  value={preferNotToShareReason ? "" : cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  disabled={preferNotToShareReason || cancellingReservation}
                  style={{
                    resize: "none",
                    fontSize: "0.875rem",
                    opacity: preferNotToShareReason ? 0.5 : 1,
                    background: preferNotToShareReason ? "var(--color-ivory)" : "#FFFFFF",
                  }}
                />

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginTop: "0.6rem",
                    cursor: "pointer",
                    fontSize: "0.8125rem",
                    color: "var(--color-charcoal-soft)",
                    userSelect: "none",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={preferNotToShareReason}
                    onChange={(e) => {
                      setPreferNotToShareReason(e.target.checked);
                      if (e.target.checked) setCancelReason("");
                    }}
                    disabled={cancellingReservation}
                    style={{ accentColor: "var(--color-maroon)", width: "16px", height: "16px", cursor: "pointer" }}
                  />
                  <span>I prefer not to share a reason</span>
                </label>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  justifyContent: "flex-end",
                  marginTop: "1.25rem",
                  paddingTop: "0.85rem",
                  borderTop: "1px solid var(--color-border-soft)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowCancelModal(false)}
                  disabled={cancellingReservation}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: "1 1 auto", justifyContent: "center" }}
                >
                  Keep Reservation
                </button>
                <button
                  type="button"
                  onClick={handleConfirmExitAndCancel}
                  disabled={cancellingReservation}
                  className="btn btn-primary btn-sm"
                  style={{
                    flex: "1 1 auto",
                    justifyContent: "center",
                    background: "var(--color-maroon)",
                  }}
                  id="confirm-cancel-exit-btn"
                >
                  {cancellingReservation ? "Cancelling..." : "Confirm & Exit"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="card card-padded" style={{ marginBottom: "1.25rem" }}>
        <button
          onClick={onBack}
          className="btn btn-ghost btn-sm"
          style={{ marginBottom: "1.25rem", padding: "0.375rem 0", gap: "0.375rem" }}
          aria-label="Go back to patient details"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>

        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", marginBottom: "0.375rem" }}>
          Review your appointment
        </h2>
        <p style={{ fontSize: "0.875rem", color: "var(--color-charcoal-soft)", marginBottom: "1.5rem" }}>
          Please verify all details before confirming your consultation.
        </p>

        

        <dl style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {reviewRows.map((row, i) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1rem",
                paddingBlock: "0.75rem",
                borderBottom: i < reviewRows.length - 1 ? "1px solid var(--color-border-soft)" : "none",
              }}
            >
              <dt
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--color-charcoal-muted)",
                  fontWeight: 500,
                  minWidth: "130px",
                  flexShrink: 0,
                }}
              >
                {row.label}
              </dt>
              <dd
                style={{
                  fontSize: "0.9375rem",
                  color: "var(--color-charcoal)",
                  textAlign: "right",
                  wordBreak: "break-word",
                }}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Document preparation checklist reminder */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(255, 252, 246, 1) 0%, rgba(247, 242, 232, 0.9) 100%)",
          border: "1.5px solid var(--color-gold)",
          borderRadius: "var(--radius-md)",
          padding: "0.875rem 1.15rem",
          marginBottom: "1.25rem",
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
        }}
        role="note"
      >
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "6px",
            background: "rgba(196, 127, 58, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-maroon)",
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <div style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", lineHeight: 1.5 }}>
          <strong style={{ color: "var(--color-charcoal)" }}>Document Checklist:</strong> Please keep any related medical reports, past lab tests, scans, or prescriptions ready on your device as a <strong>picture or PDF file</strong> before joining the consultation call.
        </div>
      </div>

      {/* Policy summary */}
      <div
        className="card"
        style={{
          padding: "1.25rem",
          marginBottom: "1.25rem",
          fontSize: "0.8125rem",
          color: "var(--color-charcoal-soft)",
          lineHeight: 1.7,
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.8125rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--color-charcoal)",
            marginBottom: "0.75rem",
          }}
        >
          Applicable policies
        </h3>
        <ul style={{ display: "flex", flexDirection: "column", gap: "0.375rem", paddingLeft: "1rem" }}>
          <li>
            <strong>Cancellation:</strong> Full refund if cancelled at least{" "}
            {APP_CONFIG.cancellationRefundHours} hours before the appointment.
            Non-refundable if cancelled within {APP_CONFIG.cancellationRefundHours} hours.
          </li>
          <li>
            <strong>Rescheduling:</strong> One free reschedule allowed if requested at least{" "}
            {APP_CONFIG.rescheduleWindowHours} hours before the original appointment.
          </li>
          <li>
            <strong>Confirmation:</strong> Your slot is confirmed only after payment is verified by our administrator.
          </li>
          <li>
            <strong>Reminder:</strong> An email reminder will be sent approximately 24 hours before your appointment.
          </li>
        </ul>
        <p style={{ marginTop: "0.75rem" }}>
          By proceeding to payment you agree to our{" "}
          <Link href="/terms" style={{ color: "var(--color-maroon)" }}>Terms of Service</Link>,{" "}
          <Link href="/cancellation-policy" style={{ color: "var(--color-maroon)" }}>
            Cancellation Policy
          </Link>
          , and{" "}
          <Link href="/privacy" style={{ color: "var(--color-maroon)" }}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      
      {/* Community Care / Financial Hardship Support */}
      {!patient.isFinancialAid && !appliedCoupon && (
        <div
          style={{
            background: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)",
            border: "1.5px solid #86EFAC",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.15rem",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <div style={{ flex: "1 1 240px" }}>
            <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#166534", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span>🤝</span>
              <span>Financially Challenged or Low Income?</span>
            </div>
            <div style={{ fontSize: "0.8125rem", color: "#15803D", lineHeight: 1.45, marginTop: "0.2rem" }}>
              Dr. Dhondup Tashi provides 100% free consultation (₹0) for patients facing financial hardship.
            </div>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={() => {
              if (onUpdatePatient) {
                onUpdatePatient("isFinancialAid", true);
              }
            }}
            className="btn btn-sm"
            style={{
              background: "#15803D",
              color: "#FFFFFF",
              border: "none",
              fontWeight: 700,
              padding: "0.5rem 1rem",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(21, 128, 61, 0.2)",
            }}
          >
            Apply Free Consultation (₹0)
          </button>
        </div>
      )}

      {patient.isFinancialAid && (
        <div
          style={{
            background: "#ECFDF5",
            border: "1.5px solid #10B981",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.15rem",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🤝</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#065F46" }}>
                Free Consultation Active (₹0)
              </div>
              <div style={{ fontSize: "0.8125rem", color: "#047857" }}>
                Waived under Community Care for financial hardship. No payment needed.
              </div>
            </div>
          </div>
          {onUpdatePatient && (
            <button
              type="button"
              onClick={() => onUpdatePatient("isFinancialAid", false)}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: "0.75rem", color: "#6B7280" }}
            >
              Cancel
            </button>
          )}
        </div>
      )}

      {/* Coupon / Promo Code Box */}
      <div
        style={{
          background: "var(--color-cream)",
          border: "1.5px dashed var(--color-border-soft)",
          borderRadius: "var(--radius-md)",
          padding: "1rem 1.15rem",
          marginBottom: "1.25rem",
        }}
      >
        <div style={{ fontSize: "0.825rem", fontWeight: 600, color: "var(--color-charcoal)", marginBottom: "0.5rem" }}>
          Arvind Reddy Charity Care Voucher
        </div>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Enter voucher code"
            value={couponInput}
            onChange={(e) => {
              setCouponInput(e.target.value);
              setCouponError(null);
            }}
            disabled={!!appliedCoupon}
            style={{
              flex: 1,
              padding: "0.55rem 0.85rem",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              fontWeight: 600,
              background: appliedCoupon ? "rgba(16, 185, 129, 0.08)" : "#FFFFFF",
            }}
          />
          {appliedCoupon ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                setAppliedCoupon(null);
                setCouponInput("");
                setCouponError(null);
              }}
              className="btn btn-secondary btn-sm"
              style={{ padding: "0.5rem 0.85rem", fontSize: "0.8rem", color: "#B91C1C", borderColor: "#FCA5A5" }}
            >
              Remove
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={async () => {
                const code = couponInput.trim().toUpperCase();
                if (code === "ARVINDREDDYCHARITY") {
                  setAppliedCoupon(code);
                  setCouponError(null);
                  await handleProceedToPayment(code);
                } else if (!code) {
                  setCouponError("Please enter a voucher code");
                } else {
                  setCouponError("Invalid or expired voucher code");
                }
              }}
              className="btn btn-secondary btn-sm"
              style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", fontWeight: 700 }}
            >
              {submitting ? "Booking..." : "Apply & Confirm"}
            </button>
          )}
        </div>
        {appliedCoupon && (
          <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#065F46", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <span>✓</span> Voucher applied: Arvind Reddy Charity — 100% Sponsored Consultation (₹0).
          </div>
        )}
        {couponError && (
          <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#DC2626" }}>
            {couponError}
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          style={{
            background: "var(--color-maroon-muted)",
            border: "1px solid rgba(123,45,62,0.3)",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.25rem",
            marginBottom: "1.25rem",
            color: "var(--color-maroon)",
            fontSize: "0.875rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
          role="alert"
        >
          <strong>Notice:</strong>
          <span>{errorMsg}</span>
          <button
            onClick={onBack}
            className="btn btn-secondary btn-sm"
            style={{ alignSelf: "flex-start", marginTop: "0.25rem" }}
          >
            Choose a different time
          </button>
        </div>
      )}

      <button
        className="btn btn-primary btn-lg"
        style={{
          width: "100%",
          justifyContent: "center",
          background: isEffectiveFree ? "#059669" : undefined,
          borderColor: isEffectiveFree ? "#047857" : undefined,
        }}
        onClick={() => handleProceedToPayment()}
        disabled={submitting}
        id="pay-btn"
      >
        {submitting ? isEffectiveFree ? "Confirming your free consultation..." : "Generating payment request..." : isEffectiveFree ? "{t.booking.confirmFreeBtn}"
            : APP_CONFIG.payment.mode === "upi_qr"
              ? `Proceed to Pay via UPI QR — ${patient.isFamilyHeadDiscount ? APP_CONFIG.familyHeadSubsidy.feeDisplay : APP_CONFIG.consultationFeeDisplay}`
              : `Proceed to Payment — ${patient.isFamilyHeadDiscount ? APP_CONFIG.familyHeadSubsidy.feeDisplay : APP_CONFIG.consultationFeeDisplay}`}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          {isEffectiveFree ? (
            <polyline points="20 6 9 17 4 12" />
          ) : (
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          )}
        </svg>
      </button>
      <p
        style={{
          textAlign: "center",
          fontSize: "0.75rem",
          color: "var(--color-charcoal-muted)",
          marginTop: "0.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.375rem",
        }}
      >
        {isEffectiveFree ? (
          <span>🎉 Zero payment required · Direct Google Meet invite dispatched to your email</span>
        ) : (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {APP_CONFIG.payment.mode === "upi_qr"
              ? "Official UPI QR Code · Instant Confirmation"
              : "Secure payment via Razorpay · Instant confirmation with Google Meet link"}
          </>
        )}
      </p>
    </div>
  );
}

/* =========================================================
   STEP 5: CONFIRMED
   ========================================================= */
function StepConfirmed({ appointment, slot, patient }: { appointment: any; slot: SelectedSlot; patient: PatientFormData; }) {
  const { t, isTibetan } = useLanguage();
  const [copied, setCopied] = useState(false);

  const displayDate = new Date(slot.date + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const meetLink = appointment.google_meet_link || `https://meet.google.com/drt-consult-${appointment.id?.slice(0, 8)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(meetLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Construct Google Calendar Link
  const appointmentStart = new Date(`${slot.date}T${slot.slotId}:00+05:30`);
  const appointmentEnd = new Date(appointmentStart.getTime() + 20 * 60 * 1000);
  const formatGCal = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");
  const gcalDates = `${formatGCal(appointmentStart)}/${formatGCal(appointmentEnd)}`;
  const gcalTitle = encodeURIComponent(`Dr. Dhondup Tashi — Medical Consultation (${patient.fullName})`);
  const gcalDetails = encodeURIComponent(
    `Online medical consultation with Dr. Dhondup Tashi.\n\n` +
    `Patient: ${patient.fullName}\n` +
    `Booking ID: ${appointment.id}\n` +
    `Google Meet: ${meetLink}\n\n` +
    `Please be ready 5 minutes before scheduled time with any previous reports or prescriptions.`
  );
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${gcalTitle}&dates=${gcalDates}&details=${gcalDetails}&location=${encodeURIComponent(meetLink)}`;

  // If submitted via manual UPI verification
  if (appointment.isManualUpi) {
    return (
      <div className="card card-padded" style={{ textAlign: "left" }} id="booking-confirmation-card">
        {/* Verification Pending Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            paddingBottom: "1.5rem",
            borderBottom: "1px solid var(--color-border-soft)",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "#FFF8E1",
              border: "2px solid #FFC107",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: "#F57F17",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#E65100",
              }}
            >
              {isTibetan ? "དངུལ་སྤྲོད་ཞིབ་བཤེར་བྱེད་བཞིན་པ།" : "Manual Verification Pending"}
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.6rem",
                color: "var(--color-charcoal)",
                margin: 0,
              }}
            >
              {isTibetan ? "སྨན་བཅོས་བསྟེན་གཏུག་རེ་འདུན་འབྱོར་སོང་།" : "Consultation Request Received"}
            </h2>
          </div>
        </div>

        {/* Booking & UTR Reference Card */}
        <div
          style={{
            background: "var(--color-cream)",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.25rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1rem",
            marginBottom: "1.5rem",
            border: "1px solid var(--color-border-soft)",
          }}
        >
          <div>
            <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>
              Booking Reference
            </span>
            <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: "0.95rem", color: "var(--color-charcoal)" }}>
              {appointment.bookingRef || `DT-${appointment.id?.replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase()}`}
            </span>
          </div>

          <div>
            <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>
              {isTibetan ? "དངུལ་སྤྲོད་གནས་སྟངས།" : "Payment Status"}
            </span>
            <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "#E65100" }}>
              {isTibetan ? "ཞིབ་བཤེར་སྒུག་བཞིན་པ།" : "Awaiting Manual Verification"}
            </span>
          </div>

          <div>
            <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>
              {isTibetan ? "སྤྲད་པའི་རིན་དངུལ།" : "Amount Submitted"}
            </span>
            <span
              style={{
                display: "inline-block",
                background: "#FFF3E0",
                color: "#E65100",
                fontWeight: 700,
                fontSize: "0.85rem",
                padding: "0.2rem 0.6rem",
                borderRadius: "999px",
                marginTop: "0.2rem",
              }}
            >
              {patient.isFamilyHeadDiscount ? `${APP_CONFIG.familyHeadSubsidy.feeDisplay} (Subsidized)` : APP_CONFIG.consultationFeeDisplay} · Pending Verification
            </span>
          </div>
        </div>

        {/* Verification Next Steps Card */}
        <div
          style={{
            background: "var(--color-ivory)",
            border: "1.5px solid var(--color-gold)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
            marginBottom: "1.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                background: "rgba(196,127,58,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-maroon)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div>
              <h3 style={{ fontSize: "1.05rem", margin: 0, color: "var(--color-charcoal)", fontFamily: "var(--font-sans)", fontWeight: 600 }}>
                What happens next?
              </h3>
              <p style={{ margin: 0, fontSize: "0.8125rem", color: "var(--color-charcoal-soft)" }}>
                Administrator verification in accordance with clinic safety protocol
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.875rem", color: "var(--color-charcoal)", lineHeight: 1.6 }}>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
              <span style={{ background: "var(--color-maroon)", color: "#FFFFFF", width: "22px", height: "22px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
                1
              </span>
              <div>
                <strong>Administrator Bank Verification:</strong> Our administrative team will verify your transfer credit against Dr. Dhondup Tashi&apos;s ICICI bank statement.
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
              <span style={{ background: "var(--color-maroon)", color: "#FFFFFF", width: "22px", height: "22px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
                2
              </span>
              <div>
                <strong>Google Meet Link via Email:</strong> Once confirmed, your official appointment confirmation with private Google Meet consultation link will be dispatched immediately to <strong>{patient.emailAddress}</strong>.
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
              <span style={{ background: "var(--color-maroon)", color: "#FFFFFF", width: "22px", height: "22px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
                3
              </span>
              <div>
                <strong>Verification Timeline:</strong> Verifications are typically handled within 15 to 30 minutes during standard clinic hours (9:00 AM – 7:00 PM IST).
              </div>
            </div>
          </div>
        </div>

        {/* Appointment Details Summary */}
        <h3
          style={{
            fontSize: "0.875rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "var(--color-charcoal-soft)",
            marginBottom: "0.75rem",
          }}
        >
          Appointment Summary
        </h3>

        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
            background: "var(--color-cream)",
            padding: "1.25rem",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border-soft)",
            marginBottom: "1.75rem",
          }}
        >
          <div>
            <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Requested Date & Time</dt>
            <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
              {displayDate}
            </dd>
            <dd style={{ fontSize: "0.8125rem", color: "var(--color-maroon)", margin: "0.125rem 0 0", fontWeight: 500 }}>
              {slot.slotLabel} IST (20 minutes)
            </dd>
          </div>

          <div>
            <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Patient</dt>
            <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
              {patient.fullName} (Age: {patient.age})
            </dd>
            <dd style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0.125rem 0 0" }}>
              {patient.emailAddress}{patient.mobileNumber ? ` · ${patient.mobileNumber}` : ""}
            </dd>
          </div>

          <div>
            <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Attending Physician</dt>
            <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
              {APP_CONFIG.doctor.name}
            </dd>
            <dd style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0.125rem 0 0" }}>
              KMC Registration No.: {APP_CONFIG.doctor.kmcRegistration || "1,05,969"}
            </dd>
          </div>

          <div>
            <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Verification Status</dt>
            <dd style={{ fontSize: "0.875rem", fontWeight: 600, color: "#E65100", margin: "0.25rem 0 0" }}>
              Pending Bank Check
            </dd>
            <dd style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0.125rem 0 0", fontFamily: "monospace" }}>
              Ref: {appointment.utrNumber}
            </dd>
          </div>
        </dl>

        {/* Preparation guidelines */}
        <div
          style={{
            background: "var(--color-ivory)",
            border: "1px solid var(--color-border-soft)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem",
            marginBottom: "1.75rem",
            lineHeight: 1.6,
            fontSize: "0.8125rem",
            color: "var(--color-charcoal-soft)",
          }}
        >
          <h4 style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0 0 0.5rem" }}>
            How to prepare for your consultation:
          </h4>
          <ul style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <li>
              Keep your phone or email inbox open to receive the confirmed Google Meet link once verified.
            </li>
            <li>
              Gather previous medical records, prescription slips, or laboratory reports relevant to your visit.
            </li>
            <li>
              Ensure you are in a private, quiet space with adequate lighting and stable internet access for the video call.
            </li>
          </ul>
        </div>

        {/* Action Footer */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "space-between", alignItems: "center" }}>
          <button
            onClick={() => window.print()}
            className="btn btn-secondary btn-sm"
            style={{ gap: "0.375rem" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print / Save Receipt
          </button>

          <Link href="/" className="btn btn-ghost btn-sm">
            Return to Home Page →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-padded" style={{ textAlign: "left" }} id="booking-confirmation-card">
      {/* Success Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          paddingBottom: "1.5rem",
          borderBottom: "1px solid var(--color-border-soft)",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "#E8F5E9",
            border: "2px solid #81C784",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            color: "#2E7D32",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: (appointment.consultation_fee === 0 || appointment.isFirstFree) ? "#065F46" : "#2E7D32",
            }}
          >
            {(appointment.consultation_fee === 0 || appointment.isFirstFree)
              ? "🤝 Free Consultation · Community Care (₹0)"
              : "Payment Verified & Confirmed"}
          </span>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.6rem",
              color: "var(--color-charcoal)",
              margin: 0,
            }}
          >
            Consultation Confirmed
          </h2>
        </div>
      </div>

      {/* Booking Identifier Badge */}
      <div
        style={{
          background: "var(--color-cream)",
          borderRadius: "var(--radius-md)",
          padding: "0.875rem 1.25rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "1.5rem",
          border: "1px solid var(--color-border-soft)",
        }}
      >
        <div>
          <span style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>
            Booking Reference ID
          </span>
          <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: "0.95rem", color: "var(--color-charcoal)" }}>
            {appointment.id}
          </span>
        </div>
        <div>
          <span
            style={{
              display: "inline-block",
              background: (appointment.consultation_fee === 0 || appointment.isFirstFree) ? "#ECFDF5" : "#E8F5E9",
              color: (appointment.consultation_fee === 0 || appointment.isFirstFree) ? "#065F46" : "#1B5E20",
              fontWeight: 600,
              fontSize: "0.75rem",
              padding: "0.25rem 0.625rem",
              borderRadius: "999px",
            }}
          >
            {(appointment.consultation_fee === 0 || appointment.isFirstFree)
              ? "Fee: FREE (₹0 · Waived)"
              : `Paid: ₹${appointment.consultation_fee || APP_CONFIG.consultationFee}`}
          </span>
        </div>
      </div>

      {/* Google Meet Call Card */}
      <div
        style={{
          background: "var(--color-ivory)",
          border: "1.5px solid var(--color-gold)",
          borderRadius: "var(--radius-lg)",
          padding: "1.5rem",
          marginBottom: "1.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "rgba(196,127,58,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-maroon)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: "1.05rem", margin: 0, color: "var(--color-charcoal)", fontFamily: "var(--font-sans)", fontWeight: 600 }}>
              {isTibetan ? "Google Meet དྲ་ཐོག་བརྙན་ལམ་ཁང་མིག" : "Google Meet Video Room"}
            </h3>
            <p style={{ margin: 0, fontSize: "0.8125rem", color: "var(--color-charcoal-soft)" }}>
              {isTibetan ? "སྨན་པ་དོན་གྲུབ་བཀྲ་ཤིས་མཆོག་དང་མཉམ་དུ་གསང་རྒྱ་ལྡན་པའི་དྲ་ཐོག་བརྙན་ལམ་ཁང་མིག" : `Your private teleconsultation room with ${APP_CONFIG.doctor.name}`}
            </p>
          </div>
        </div>

        <div
          style={{
            background: "var(--color-cream)",
            padding: "0.75rem 1rem",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border-soft)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginBottom: "1rem",
            wordBreak: "break-all",
          }}
        >
          <code style={{ fontSize: "0.8125rem", color: "var(--color-maroon)", fontWeight: 600 }}>
            {meetLink}
          </code>
          <button
            onClick={handleCopyLink}
            className="btn btn-ghost btn-sm"
            style={{ flexShrink: 0, fontSize: "0.75rem", padding: "0.375rem 0.625rem" }}
          >
            {copied ? "Copied! ✓" : "Copy"}
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <a
            href={meetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ flex: 1, minWidth: "200px", justifyContent: "center" }}
            id="join-meet-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            Join Google Meet Call
          </a>

          <a
            href={gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ flex: 1, minWidth: "180px", justifyContent: "center" }}
            id="add-gcal-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {isTibetan ? "Google ཟླ་ཐོར་འཇུག་པ།" : "Add to Google Calendar"}
          </a>
        </div>
      </div>

      {/* Appointment Summary Details */}
      <h3
        style={{
          fontSize: "0.875rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          color: "var(--color-charcoal-soft)",
          marginBottom: "0.75rem",
        }}
      >
        Appointment Details
      </h3>

      <dl
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          background: "var(--color-cream)",
          padding: "1.25rem",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border-soft)",
          marginBottom: "1.75rem",
        }}
      >
        <div>
          <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Date & Time</dt>
          <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
            {displayDate}
          </dd>
          <dd style={{ fontSize: "0.8125rem", color: "var(--color-maroon)", margin: "0.125rem 0 0", fontWeight: 500 }}>
            {slot.slotLabel} IST (20 minutes)
          </dd>
        </div>

        <div>
          <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Patient</dt>
          <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
            {patient.fullName} (Age: {patient.age})
          </dd>
          <dd style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0.125rem 0 0" }}>
            {patient.emailAddress}{patient.mobileNumber ? ` · ${patient.mobileNumber}` : ""}
          </dd>
        </div>

        <div>
          <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Attending Physician</dt>
          <dd style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0" }}>
            {APP_CONFIG.doctor.name}
          </dd>
          <dd style={{ fontSize: "0.8125rem", color: "var(--color-charcoal-soft)", margin: "0.125rem 0 0" }}>
            KMC Registration No.: {APP_CONFIG.doctor.kmcRegistration || "1,05,969"}
          </dd>
        </div>

        <div>
          <dt style={{ fontSize: "0.75rem", color: "var(--color-charcoal-muted)" }}>Payment Reference</dt>
          <dd style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0.25rem 0 0", fontFamily: "monospace" }}>
            {appointment.razorpay_payment_id || "Verified"}
          </dd>
          <dd style={{ fontSize: "0.8125rem", color: "#2E7D32", margin: "0.125rem 0 0" }}>
            Status: Confirmed & Paid
          </dd>
        </div>
      </dl>

      {/* Patient Preparation Instructions */}
      <div
        style={{
          background: "var(--color-ivory)",
          border: "1px solid var(--color-border-soft)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          marginBottom: "1.75rem",
          lineHeight: 1.6,
          fontSize: "0.8125rem",
          color: "var(--color-charcoal-soft)",
        }}
      >
        <h4 style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-charcoal)", margin: "0 0 0.5rem" }}>
          How to prepare for your consultation:
        </h4>
        <ul style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <li>
            Please join the Google Meet room <strong>3 to 5 minutes before</strong> your scheduled time ({slot.slotLabel} IST).
          </li>
          <li>
            Keep recent medical records, lab test reports, scans, and past prescription slips ready as a <strong>clear picture (photo) or PDF file</strong> on your device.
          </li>
          <li>
            Ensure you are in a quiet room with sufficient lighting and a reliable internet connection.
          </li>
          <li>
            Confirmation and instructions have also been sent to <strong>{patient.emailAddress}</strong>.
          </li>
          <li>
            Need to reschedule? You can reschedule once at least {APP_CONFIG.rescheduleWindowHours} hours before the appointment.
          </li>
        </ul>
      </div>

      {/* Action Footer */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "space-between", alignItems: "center" }}>
        <button
          onClick={() => window.print()}
          className="btn btn-secondary btn-sm"
          style={{ gap: "0.375rem" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print / Save Receipt
        </button>

        <Link href="/" className="btn btn-ghost btn-sm">
          Return to Home Page →
        </Link>
      </div>
    </div>
  );
}
