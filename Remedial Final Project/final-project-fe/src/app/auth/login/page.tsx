"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Controller } from "react-hook-form";
import {
  Field,
  FieldLabel,
  FieldError,
} from "@/src/components/ui/field";
import { Button } from "@/src/components/ui/button";
import { useLoginForm } from "@/src/hooks/login/useLoginForm";
import { Input } from "@/src/components/ui/input";
import Link from "next/link";
import { ArrowLeft, Shield, FileText } from "lucide-react";

const LoginPage = () => {
  const { form, onSubmit, isLoading } = useLoginForm();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-teal-950/20 dark:via-cyan-950/20 dark:to-blue-950/20" />

      {/* Decorative Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-400/20 to-teal-400/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-teal-600 transition-colors">
              <ArrowLeft size={20} />
              <span>Back to home</span>
            </Link>

            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center space-x-2 group">
                <div className="relative">
                  <FileText className="h-12 w-12 text-teal-600 group-hover:text-teal-700 transition-colors" />
                  <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-cyan-500 rounded-full animate-pulse" />
                </div>
                <span className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  InvoiMate
                </span>
              </Link>

              <p className="text-2xl font-semibold text-slate-900 dark:text-white">
                Welcome back!
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Sign in to manage your invoices, track payments, and grow your business with our professional invoice management system.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="space-y-4 pt-8">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                  <Shield className="text-teal-600 dark:text-teal-400" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Secure & Encrypted</p>
                  <p className="text-sm">Your data is protected with bank-level security</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">50K+</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Active Users</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">99.9%</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Uptime</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">24/7</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            {/* Mobile Logo */}
            <div className="lg:hidden mb-8 text-center">
              <Link href="/" className="inline-flex items-center gap-2 mb-6 text-slate-600 dark:text-slate-400 hover:text-teal-600 transition-colors">
                <ArrowLeft size={20} />
                <span>Back to home</span>
              </Link>
              <Link href="/" className="inline-flex items-center space-x-2 group justify-center mt-4">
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
              <CardHeader className="space-y-2">
                <CardTitle className="text-3xl font-bold text-slate-900 dark:text-white">
                  Sign In
                </CardTitle>
                <CardDescription className="text-base">
                  Enter your credentials to access your account
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                  <Controller
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={field.name} className="text-slate-700 dark:text-slate-300 font-medium">
                          Email Address
                        </FieldLabel>
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="name@example.com"
                          autoComplete="email"
                          disabled={isLoading}
                          className="h-11 text-base"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <div className="flex items-center justify-between">
                          <FieldLabel htmlFor={field.name} className="text-slate-700 dark:text-slate-300 font-medium">
                            Password
                          </FieldLabel>
                          <Link
                            href="/auth/forgot-password"
                            className="text-sm text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 font-medium"
                          >
                            Forgot?
                          </Link>
                        </div>
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          type="password"
                          autoComplete="current-password"
                          disabled={isLoading}
                          placeholder="Enter your password"
                          className="h-11 text-base"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Button
                    className="w-full h-11 text-base font-semibold bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Signing in...
                      </span>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>
              </CardContent>

              <CardFooter className="flex-col space-y-4">
                <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-slate-900 text-slate-500">
                      Don&apos;t have an account?
                    </span>
                  </div>
                </div>

                <Link href="/auth/register" className="w-full">
                  <Button
                    variant="outline"
                    className="w-full h-11 text-base font-semibold border-2 hover:bg-teal-50 hover:border-teal-600 hover:text-teal-600 dark:hover:bg-teal-950/30"
                  >
                    Create Account
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
