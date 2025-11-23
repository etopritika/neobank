import { z } from "zod";

/**
 * Email validation schema
 */
export const emailSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email("Invalid email address."),
});

export type EmailFormData = z.infer<typeof emailSchema>;
