"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { Mail, ArrowLeft, FileText } from "lucide-react";

const VerifyEmailPendingPage = () => {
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
                <Mail className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                Check Your Email
              </CardTitle>
              <CardDescription className="text-base mt-2">
                We've sent you a verification link
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <p className="text-slate-600 dark:text-slate-400">
                  We've sent a verification email to your inbox. Please click the link in the email to verify your account and complete your registration.
                </p>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Didn't receive the email?
                  </p>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1 text-left">
                    <li>• Check your spam or junk folder</li>
                    <li>• Make sure you entered the correct email address</li>
                    <li>• Wait a few minutes and check again</li>
                  </ul>
                </div>

                <div className="pt-4 space-y-3">
                  <Link href="/auth/login" className="block">
                    <Button
                      className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                    >
                      Go to Login
                    </Button>
                  </Link>

                  <Link href="/" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-2 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-slate-500 mt-6">
            Need help? <Link href="/support" className="text-teal-600 hover:text-teal-700 font-medium">Contact Support</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPendingPage;
