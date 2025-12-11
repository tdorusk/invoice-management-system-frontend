"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Navbar } from "@/src/components/navbar/navbar";
import {
  FileText,
  Users,
  Package,
  TrendingUp,
  Clock,
  Shield,
  Mail,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: FileText,
      title: "Professional Invoices",
      description: "Create beautiful, professional invoices in minutes with customizable templates.",
    },
    {
      icon: Users,
      title: "Client Management",
      description: "Keep track of all your clients and their payment preferences in one place.",
    },
    {
      icon: Package,
      title: "Product Catalog",
      description: "Manage your products and services with detailed descriptions and pricing.",
    },
    {
      icon: Clock,
      title: "Recurring Invoices",
      description: "Set up automatic recurring invoices and never miss a billing cycle.",
    },
    {
      icon: TrendingUp,
      title: "Business Insights",
      description: "Track your revenue, pending payments, and business performance at a glance.",
    },
    {
      icon: Mail,
      title: "Email Integration",
      description: "Send invoices directly to clients via email with one click.",
    },
  ];

  const benefits = [
    "Easy to use interface",
    "Secure data encryption",
    "Real-time sync",
    "Export to PDF",
    "Mobile responsive",
    "24/7 support",
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 dark:bg-teal-900/30 rounded-full text-sm font-medium text-teal-700 dark:text-teal-300">
                <Shield size={16} />
                <span>Trusted by 10,000+ businesses</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                Professional Invoice Management Made{" "}
                <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  Simple
                </span>
              </h1>

              <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                Professional invoice management system for your business. Create, send, and track invoices with ease.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/login">
                  <Button size="lg" className="gap-2 text-lg px-8">
                    Get Started
                    <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">50K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Invoices Created</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">99%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Customer Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Support Available</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-600/20 to-cyan-600/20 rounded-3xl blur-3xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                <Image
                  src="/invoicecHomePage.jpg"
                  alt="InvoiMate Dashboard Preview"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything You Need to Manage Invoices
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Powerful features to streamline your invoicing workflow and get paid faster.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 hover:border-teal-500 transition-all duration-300 hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="mb-4 w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <Icon className="text-teal-600 dark:text-teal-400" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                Why Choose InvoiMate?
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Join thousands of businesses that trust InvoiMate for their invoicing needs.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                    <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-blue-950/30 dark:to-purple-950/30 border-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                      Create Professional Invoices
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Design and customize invoices that reflect your brand and impress your clients.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-purple-950/30 dark:to-pink-950/30 border-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                      Track Your Business Growth
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Monitor your revenue, expenses, and business performance with real-time analytics.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-pink-950/30 dark:to-orange-950/30 border-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                      Save Time with Automation
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Set up recurring invoices and automatic payment reminders to save hours every week.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Streamline Your Invoicing?
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Join thousands of businesses using InvoiMate to manage their invoices efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/login">
              <Button size="lg" variant="secondary" className="gap-2 text-lg px-8">
                Get Started
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="InvoiMate Logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="text-xl font-bold text-white">InvoiMate</span>
            </div>
            <p className="text-center">
              &copy; {new Date().getFullYear()} InvoiMate. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
