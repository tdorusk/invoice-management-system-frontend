import { z } from "zod";

export const LoginFormSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .min(1, "Email is required")
    .includes("@", { message: "Invalid email address" }),
  password: z
    .string({ message: "Password is required" })
    .min(6, "Password must be at least 6 characters long"),
});

export type LoginFormData = z.infer<typeof LoginFormSchema>;