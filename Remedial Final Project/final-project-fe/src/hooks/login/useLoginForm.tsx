import { useForm } from "react-hook-form";
import { LoginFormSchema, LoginFormData } from "@/src/app/auth/form/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

export const useLoginForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginFormSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post("/api/auth/login", {
        email: data.email,
        password: data.password,
      });

      // Handle different response formats from backend
      let token: string;
      let user: any;

      if (response.data.data) {
        token = response.data.data.token || response.data.data.accessToken;
        user = response.data.data.user;
      } else {
        token = response.data.token || response.data.accessToken;
        user = response.data.user;
      }

      if (!token || !user) {
        throw new Error("Invalid response from server - missing token or user data");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      Cookies.set("token", token, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
      });

      toast.success("Login successful!");

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Login failed. Please check your credentials.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return { form, onSubmit, isLoading };
};