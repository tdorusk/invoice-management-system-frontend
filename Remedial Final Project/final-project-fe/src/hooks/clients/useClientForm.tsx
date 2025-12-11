import { useForm } from "react-hook-form";
import { ClientFormSchema, ClientFormData } from "@/src/app/auth/form/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Client } from "@/src/types";

interface UseClientFormProps {
  mode: "create" | "edit";
  clientId?: number;
}

export const useClientForm = ({ mode, clientId }: UseClientFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(mode === "edit");

  const form = useForm<ClientFormData>({
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      address: "",
      city: "",
      country: "",
      postalCode: "",
    },
    resolver: zodResolver(ClientFormSchema),
  });

  useEffect(() => {
    if (mode === "edit" && clientId) {
      fetchClient();
    }
  }, [mode, clientId]);

  const fetchClient = async () => {
    if (!clientId) return;

    setIsFetching(true);
    try {
      const response = await axiosInstance.get(`/api/clients/${clientId}`);

      // Handle different response structures
      let client: Client | null = null;

      if (response.data.data) {
        if (response.data.data.client) {
          client = response.data.data.client;
        } else {
          client = response.data.data;
        }
      } else if (response.data.client) {
        client = response.data.client;
      } else {
        client = response.data;
      }

      if (!client) {
        throw new Error("Client data not found in response");
      }

      form.reset({
        name: client.name || "",
        email: client.email || "",
        phoneNumber: client.phoneNumber || "",
        address: client.address || "",
        city: client.city || "",
        country: client.country || "",
        postalCode: client.postalCode || "",
      });
    } catch (error: any) {
      toast.error("Failed to load client data");
      router.push("/dashboard/clients");
    } finally {
      setIsFetching(false);
    }
  };

  const onSubmit = async (data: ClientFormData) => {
    setIsLoading(true);
    try {
      if (mode === "create") {
        await axiosInstance.post("/api/clients", data);
        toast.success("Client created successfully");
      } else {
        await axiosInstance.put(`/api/clients/${clientId}`, data);
        toast.success("Client updated successfully");
      }

      router.push("/dashboard/clients");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || `Failed to ${mode} client`;

      // Handle validation errors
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
