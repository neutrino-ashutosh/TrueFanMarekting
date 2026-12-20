import { z } from "zod";
import { revenueBands } from "@/content/site";

/** One schema, used by the browser (instant feedback) and the server (the real check). */
export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().min(2, "Please enter your company name.").max(150),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10 digit Indian mobile number."),
  email: z
    .union([z.literal(""), z.email("That email address doesn’t look right.").max(200)])
    .optional(),
  revenue: z.enum(["", ...revenueBands]).optional(),
  consent: z.literal(true, { error: "Please tick the consent box so we can contact you." }),
  sourcePage: z.string().max(300).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
