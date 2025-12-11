import { z } from "zod";

export const ProductFormSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  price: z
    .number()
    .min(0, "Price must be greater than or equal to 0")
    .refine((val) => val !== undefined, {
      message: "Price is required",
    }),
  quantity: z
    .number()
    .min(0, "Quantity must be greater than or equal to 0")
    .refine((val) => val !== undefined, {
      message: "Quantity is required"
    }),
  unit: z.string().optional(),
  sku: z.string().optional(),
  category: z.string().optional(),
});

export type ProductFormData = z.infer<typeof ProductFormSchema>;
