import { z } from "zod";

export const patientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[0-9+()\- ]{8,20}$/.test(val), {
      message: "Please enter a valid phone number (8-20 digits)",
    })
    .default(""),
  age: z
    .number()
    .int("Age must be a whole number")
    .min(1, "Age must be greater than 0")
    .max(130, "Please enter a realistic age"),
  reason: z
    .string()
    .trim()
    .max(1000, "Reason must not exceed 1000 characters")
    .optional()
    .or(z.literal("")),
  language: z
    .string()
    .trim()
    .max(50)
    .default("English"),
  isFamilyHeadDiscount: z.boolean().optional().default(false),
  isFinancialAid: z.boolean().optional().default(false),
});

export const createBookingHoldSchema = patientFormSchema.extend({
  appointmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Appointment date must be in YYYY-MM-DD format"),
  slotTime: z.enum(["18:30", "18:50", "19:10", "19:30", "19:50", "20:10"]),
  couponCode: z.string().trim().optional(),
});

export type PatientFormValues = z.infer<typeof patientFormSchema>;
export type CreateBookingHoldValues = z.infer<typeof createBookingHoldSchema>;
