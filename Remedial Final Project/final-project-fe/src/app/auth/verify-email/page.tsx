"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { CheckCircle, XCircle, Loader2, FileText } from "lucide-react";
import axiosInstance from "@/src/lib/axios";

const VerifyEmailContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Verification token is missing");
      return;
    }

    verifyEmail(token);
  }, [searchParams]);

  const verifyEmail = async (token: string) => {
    try {
      const response = await axiosInstance.get(`/api/auth/verify-email?token=${token}`);

      setStatus("success");
      setMessage(response.data.message || "Your email has been verified successfully!");

      // Redirect to login after 3 seconds
      setTimeout(() => {
        router.push("/auth/login");
      }, 3000);
    } catch (error: any) {

      setStatus("error");
      setMessage(error.response?.data?.message || "Email verification failed. The link may be invalid or expired.");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-teal-950/20 dark:via-cyan-950/20 dark:to-blue-950/20" />

      {/* Decorative Shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-cyan-400/20 to-teal-400/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2 group">
              <div className="relative">
                <FileText className="h-10 w-10 text-teal-600 group-hover:text-teal-700 transition-colors" />
                <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-cyan-500 rounded-full animate-pulse" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                InvoiMate
              </span>
            </Link>
          </div>

          <Card className="shadow-2xl border-2 backdrop-blur-sm bg-white/80 dark:bg-slate-900/80">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center mb-4">
                {status === "loading" && (
                  <Loader2 className="h-8 w-8 text-teal-600 dark:text-teal-400 animate-spin" />
                )}
                {status === "success" && (
                  <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                )}
                {status === "error" && (
                  <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                )}
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                {status === "loading" && "Verifying Your Email"}
                {status === "success" && "Email Verified!"}
                {status === "error" && "Verification Failed"}
              </CardTitle>
              <CardDescription className="text-base mt-2">
                {status === "loading" && "Please wait while we verify your email..."}
                {status === "success" && "Your account is now active"}
                {status === "error" && "We couldn't verify your email"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <p className="text-slate-600 dark:text-slate-400">
                  {message}
                </p>

                {status === "success" && (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      You will be redirected to the login page in 3 seconds...
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <p className="text-sm text-red-800 dark:text-red-200">
                      Please try registering again or contact support if the problem persists.
                    </p>
                  </div>
                )}

                <div className="pt-4 space-y-3">
                  {status === "success" && (
                    <Link href="/auth/login" className="block">
                      <Button
                        className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                      >
                        Go to Login
                      </Button>
                    </Link>
                  )}

                  {status === "error" && (
                    <>
                      <Link href="/auth/register" className="block">
                        <Button
                          className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                        >
                          Register Again
                        </Button>
                      </Link>
                      <Link href="/" className="block">
                        <Button
                          variant="outline"
                          className="w-full border-2 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          Back to Home
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {status === "error" && (
            <p className="text-center text-sm text-slate-500 mt-6">
              Need help? <Link href="/support" className="text-teal-600 hover:text-teal-700 font-medium">Contact Support</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const VerifyEmailPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  );
};

export default VerifyEmailPage;
