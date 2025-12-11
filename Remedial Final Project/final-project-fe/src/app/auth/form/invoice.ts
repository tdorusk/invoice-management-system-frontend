import { z } from "zod";

export const InvoiceItemSchema = z.object({
  productId: z.number().optional().nullable(),
  description: z.string().min(1, "Description is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  unitPrice: z.number().min(0, "Price must be greater than or equal to 0"),
  amount: z.number(),
});

export const InvoiceFormSchema = z.object({
  clientId: z.number().min(1, "Client is required"),
  issueDate: z.string().min(1, "Issue date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  items: z.array(InvoiceItemSchema).min(1, "At least one item is required"),
  tax: z.number().min(0).optional(),
  discount: z.number().min(0).optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["BANK_TRANSFER", "PAYMENT_GATEWAY"]).optional(),
  status: z.enum(["DRAFT", "PENDING", "SENT", "PAID", "OVERDUE", "CANCELLED"]).optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "OVERDUE"]).optional(),
});

export type InvoiceFormData = z.infer<typeof InvoiceFormSchema>;
export type InvoiceItemFormData = z.infer<typeof InvoiceItemSchema>;
