"use client";

import { useInvoiceForm } from "@/src/hooks/invoices/useInvoiceForm";
import { InvoiceForm } from "@/src/components/InvoiceForm";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

const CreateInvoicePage = () => {
  const { form, onSubmit, isLoading } = useInvoiceForm({ mode: "create" });

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard/invoices">
            <Button
              variant="outline"
              size="icon"
              className="border-2 hover:border-teal-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <FileText className="h-8 w-8 text-teal-600" />
              Create New Invoice
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Generate a new invoice for your client
            </p>
          </div>
        </div>

        {/* Form */}
        <InvoiceForm form={form} onSubmit={onSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default CreateInvoicePage;
