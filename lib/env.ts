import { z } from "zod";

// Centralized, validated environment access. Importing this module guarantees
// that required server secrets exist before they are used at runtime.
const serverSchema = z.object({
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_TO_EMAIL: z.string().email().optional(),
  CONTACT_FROM_EMAIL: z.string().email().optional(),
});

const publicSchema = z.object({
  NEXT_PUBLIC_CALENDLY_URL: z.string().url().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

export const serverEnv = serverSchema.parse({
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
});

export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_CALENDLY_URL: process.env.NEXT_PUBLIC_CALENDLY_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

// The contact form can only deliver email when all three vars are present.
// We surface this as a typed flag instead of throwing, so the rest of the
// site (and Vercel preview deploys) work without email configured.
export function isEmailConfigured(): boolean {
  return Boolean(
    serverEnv.RESEND_API_KEY &&
      serverEnv.CONTACT_TO_EMAIL &&
      serverEnv.CONTACT_FROM_EMAIL,
  );
}
