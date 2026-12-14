import { NextRequest, NextResponse } from "next/server";
import { APP_CONFIG } from "@/lib/config";
import { formatFeeINR, getConsultationFeeINR } from "@/lib/clinic-settings";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { name, isFinancialAid } = body;

    if (!name || typeof name !== "string") {
      return NextResponse.json(
        { error: "Patient name is required." },
        { status: 400 }
      );
    }

    const standardFee = await getConsultationFeeINR();
    const standardFeeDisplay = formatFeeINR(standardFee);

    if (isFinancialAid) {
      return NextResponse.json({
        isFirstFree: true, // indicates free waiver
        fee: 0,
        feeDisplay: "FREE (₹0)",
        originalFee: standardFee,
        originalFeeDisplay: standardFeeDisplay,
        badgeText: APP_CONFIG.financialAidSubsidy.badgeText,
        description: APP_CONFIG.financialAidSubsidy.description,
        message: "You have selected Dr. Dhondup Tashi's Community Care free consultation for financially challenged patients.",
      });
    }

    return NextResponse.json({
      isFirstFree: false,
      fee: standardFee,
      feeDisplay: standardFeeDisplay,
      originalFee: standardFee,
      originalFeeDisplay: standardFeeDisplay,
      reason: "Standard consultation fee applies.",
    });
  } catch (err) {
    console.error("Error in /api/appointments/check-eligibility:", err);
    return NextResponse.json(
      { error: "Failed to verify eligibility." },
      { status: 500 }
    );
  }
}
