import { useForm } from "react-hook-form";
import { RegisterFormSchema, RegisterFormData } from "@/src/app/auth/form/register";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";

export const useRegisterForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormData>({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(RegisterFormSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post("/api/auth/register", {
        email: data.email,
        password: data.password,
      });

      console.log("Registration response:", response.data);

      toast.success("Registration successful! Please check your email to verify your account.", {
        duration: 5000,
      });

      // Redirect to verification pending page
      setTimeout(() => {
        router.push("/auth/verify-email-pending");
      }, 2000);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";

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

  return { form, onSubmit, isLoading };
};
