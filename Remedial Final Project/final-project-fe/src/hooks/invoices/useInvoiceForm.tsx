import { useForm } from "react-hook-form";
import { InvoiceFormSchema, InvoiceFormData } from "@/src/app/auth/form/invoice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Invoice } from "@/src/types";

interface UseInvoiceFormProps {
  mode: "create" | "edit";
  invoiceId?: number;
}

export const useInvoiceForm = ({ mode, invoiceId }: UseInvoiceFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(mode === "edit");

  const form = useForm<InvoiceFormData>({
    defaultValues: {
      clientId: undefined as any,
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      items: [
        {
          productId: null,
          description: "",
          quantity: 1,
          unitPrice: 0,
          amount: 0,
        },
      ],
      tax: 0,
      discount: 0,
      notes: "",
      paymentMethod: undefined,
      status: "DRAFT",
      paymentStatus: "PENDING",
    },
    resolver: zodResolver(InvoiceFormSchema),
  });

  useEffect(() => {
    if (mode === "edit" && invoiceId) {
      fetchInvoice();
    }
  }, [mode, invoiceId]);

  const fetchInvoice = async () => {
    if (!invoiceId) return;

    setIsFetching(true);
    try {
      const response = await axiosInstance.get(`/api/invoices/${invoiceId}`);

      // Handle different response structures
      let invoice: Invoice | null = null;

      if (response.data.data) {
        if (response.data.data.invoice) {
          invoice = response.data.data.invoice;
        } else {
          invoice = response.data.data;
        }
      } else if (response.data.invoice) {
        invoice = response.data.invoice;
      } else {
        invoice = response.data;
      }

      if (!invoice) {
        throw new Error("Invoice data not found in response");
      }

      form.reset({
        clientId: invoice.clientId || undefined as any,
        issueDate: invoice.issueDate || new Date().toISOString().split("T")[0],
        dueDate: invoice.dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        items: invoice.items && invoice.items.length > 0 ? invoice.items.map(item => ({
          productId: item.productId || null,
          description: item.description || "",
          quantity: item.quantity || 1,
          unitPrice: Number(item.unitPrice) || 0,
          amount: Number(item.amount) || 0,
        })) : [{
          productId: null,
          description: "",
          quantity: 1,
          unitPrice: 0,
          amount: 0,
        }],
        tax: Number(invoice.tax) || 0,
        discount: Number(invoice.discount) || 0,
        notes: invoice.notes || "",
        paymentMethod: invoice.paymentMethod || undefined,
        status: invoice.status || "DRAFT",
        paymentStatus: invoice.paymentStatus || "PENDING",
      });
    } catch (error: any) {
      toast.error("Failed to load invoice data");
      router.push("/dashboard/invoices");
    } finally {
      setIsFetching(false);
    }
  };

  const onSubmit = async (data: InvoiceFormData) => {
    setIsLoading(true);
    try {
      // Ensure status and paymentStatus have valid values
      const invoicePayload = {
        ...data,
        status: data.status || "DRAFT",
        paymentStatus: data.paymentStatus || "PENDING",
      };

      if (mode === "create") {
        const response = await axiosInstance.post("/api/invoices", invoicePayload);
        toast.success("Invoice created successfully");
      } else {
        const response = await axiosInstance.put(`/api/invoices/${invoiceId}`, invoicePayload);
        toast.success("Invoice updated successfully");
      }

      router.push("/dashboard/invoices");
    } catch (error: any) {

      const errorMessage = error.response?.data?.message || `Failed to ${mode} invoice`;

      if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        Object.keys(errors).forEach((key) => {
          toast.error(errors[key][0]);
        });
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { form, onSubmit, isLoading, isFetching };
};
