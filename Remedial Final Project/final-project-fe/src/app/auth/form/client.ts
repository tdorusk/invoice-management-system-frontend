import { z } from "zod";

export const ClientFormSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .min(4, "Name must be at least 4 characters long"),
  email: z
    .string({ message: "Email is required" })
    .min(1, "Email is required")
    .email("Invalid email address"),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
});

export type ClientFormData = z.infer<typeof ClientFormSchema>;
