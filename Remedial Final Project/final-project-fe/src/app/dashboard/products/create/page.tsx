"use client";

import { useProductForm } from "@/src/hooks/products/useProductForm";
import { ProductForm } from "@/src/components/ProductForm";
import { ArrowLeft, Package } from "lucide-react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

const CreateProductPage = () => {
  const { form, onSubmit, isLoading } = useProductForm({ mode: "create" });

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard/products">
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
              <Package className="h-8 w-8 text-teal-600" />
              Create New Product
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Add a new product to your catalog
            </p>
          </div>
        </div>

        {/* Form */}
        <ProductForm
          form={form}
          onSubmit={onSubmit}
          isLoading={isLoading}
          mode="create"
        />
      </div>
    </div>
  );
};

export default CreateProductPage;
