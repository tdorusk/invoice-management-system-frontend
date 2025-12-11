import { useForm } from "react-hook-form";
import { ProductFormSchema, ProductFormData } from "@/src/app/auth/form/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Product } from "@/src/types";

interface UseProductFormProps {
  mode: "create" | "edit";
  productId?: number;
}

export const useProductForm = ({ mode, productId }: UseProductFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(mode === "edit");

  const form = useForm<ProductFormData>({
    defaultValues: {
      name: "",
      description: "",
      price: undefined as any,
      quantity: undefined as any,
      unit: "",
      sku: "",
      category: "",
    },
    resolver: zodResolver(ProductFormSchema),
  });

  useEffect(() => {
    if (mode === "edit" && productId) {
      fetchProduct();
    }
  }, [mode, productId]);

  const fetchProduct = async () => {
    if (!productId) return;

    setIsFetching(true);
    try {
      const response = await axiosInstance.get(`/api/products/${productId}`);

      // Handle different response structures
      let product: Product | null = null;

      if (response.data.data) {
        if (response.data.data.product) {
          product = response.data.data.product;
        } else {
          product = response.data.data;
        }
      } else if (response.data.product) {
        product = response.data.product;
      } else {
        product = response.data;
      }

      if (!product) {
        throw new Error("Product data not found in response");
      }

      form.reset({
        name: product.name || "",
        description: product.description || "",
        price: product.price || 0,
        quantity: product.quantity || 0,
        unit: product.unit || "",
        sku: product.sku || "",
        category: product.category || "",
      });
    } catch (error: any) {
      toast.error("Failed to load product data");
      router.push("/dashboard/products");
    } finally {
      setIsFetching(false);
    }
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsLoading(true);
    try {
      if (mode === "create") {
        const response = await axiosInstance.post("/api/products", data);
        console.log("Product created:", response.data);
        toast.success("Product created successfully");
      } else {
        const response = await axiosInstance.put(`/api/products/${productId}`, data);
        console.log("Product updated:", response.data);
        toast.success("Product updated successfully");
      }

      router.push("/dashboard/products");
    } catch (error: any) {

      const errorMessage = error.response?.data?.message || `Failed to ${mode} product`;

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
