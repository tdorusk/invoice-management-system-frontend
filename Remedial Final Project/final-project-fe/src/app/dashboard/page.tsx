"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { FileText, Users, Package, DollarSign, TrendingUp, ArrowRight, Plus } from "lucide-react";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";

interface DashboardStats {
  totalInvoices: number;
  pendingInvoices: number;
  totalClients: number;
  totalProducts: number;
  totalRevenue: number;
  paidInvoices: number;
  overdueInvoices: number;
}

const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalInvoices: 0,
    pendingInvoices: 0,
    totalClients: 0,
    totalProducts: 0,
    totalRevenue: 0,
    paidInvoices: 0,
    overdueInvoices: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      // Try to fetch from dedicated stats endpoint
      const response = await axiosInstance.get("/api/dashboard/stats");
      setStats(response.data.data);
    } catch (error: any) {
      // Expected: Stats endpoint might not exist in backend, use fallback
      if (error.response?.status === 404) {
        console.info("Stats endpoint not available, calculating from individual data...");
      }

      // Fallback: Fetch data from individual endpoints
      try {
        const [invoicesRes, clientsRes, productsRes] = await Promise.all([
          axiosInstance.get("/api/invoices").catch(() => ({ data: { data: [] } })),
          axiosInstance.get("/api/clients").catch(() => ({ data: { data: [] } })),
          axiosInstance.get("/api/products").catch(() => ({ data: { data: [] } })),
        ]);

        // Extract arrays from different response formats
        const getArray = (response: any) => {
          if (response.data?.data) {
            if (Array.isArray(response.data.data)) return response.data.data;
            if (Array.isArray(response.data.data.data)) return response.data.data.data;
            if (response.data.data.invoices) return response.data.data.invoices;
            if (response.data.data.clients) return response.data.data.clients;
            if (response.data.data.products) return response.data.data.products;
          }
          if (Array.isArray(response.data)) return response.data;
          return [];
        };

        const invoices = getArray(invoicesRes);
        const clients = getArray(clientsRes);
        const products = getArray(productsRes);

        // Calculate stats from fetched data
        const calculatedStats: DashboardStats = {
          totalInvoices: invoices.length,
          pendingInvoices: invoices.filter((inv: any) =>
            inv.status === "PENDING" || inv.status === "SENT"
          ).length,
          paidInvoices: invoices.filter((inv: any) => inv.status === "PAID").length,
          overdueInvoices: invoices.filter((inv: any) => inv.status === "OVERDUE").length,
          totalClients: clients.length,
          totalProducts: products.length,
          totalRevenue: invoices
            .filter((inv: any) => inv.status === "PAID")
            .reduce((sum: number, inv: any) => sum + (Number(inv.total) || 0), 0),
        };

        setStats(calculatedStats);
      } catch (fallbackError) {
        toast.error("Failed to load dashboard statistics");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Revenue",
      value: isLoading ? "-" : `Rp ${stats.totalRevenue.toLocaleString("id-ID")}`,
      icon: DollarSign,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
    },
    {
      title: "Total Invoices",
      value: isLoading ? "-" : stats.totalInvoices,
      icon: FileText,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
    },
    {
      title: "Pending Invoices",
      value: isLoading ? "-" : stats.pendingInvoices,
      icon: FileText,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      title: "Overdue Invoices",
      value: isLoading ? "-" : stats.overdueInvoices,
      icon: FileText,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      title: "Total Clients",
      value: isLoading ? "-" : stats.totalClients,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      title: "Total Products",
      value: isLoading ? "-" : stats.totalProducts,
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
  ];

  const quickActions = [
    {
      title: "Create Invoice",
      description: "Generate a new invoice for your client",
      icon: FileText,
      href: "/dashboard/invoices/create",
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      hoverColor: "hover:bg-teal-100",
    },
    {
      title: "Add Client",
      description: "Register a new client to your system",
      icon: Users,
      href: "/dashboard/clients/create",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      hoverColor: "hover:bg-cyan-100",
    },
    {
      title: "Add Product",
      description: "Create a new product or service",
      icon: Package,
      href: "/dashboard/products/create",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      hoverColor: "hover:bg-purple-100",
    },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-teal-600" />
              Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Welcome back! Here&apos;s your business overview.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card key={index} className={`border-2 ${card.borderColor} hover:shadow-lg transition-all duration-300`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardDescription className="text-slate-600 font-medium">
                      {card.title}
                    </CardDescription>
                    <div className={`p-2.5 rounded-lg ${card.bgColor}`}>
                      <Icon className={`h-5 w-5 ${card.color}`} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className={`text-3xl ${card.color}`}>
                    {card.value}
                  </CardTitle>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Plus className="h-5 w-5 text-teal-600" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Shortcuts to commonly used features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link key={index} href={action.href}>
                    <div className={`p-6 border-2 border-slate-200 rounded-lg ${action.hoverColor} transition-all duration-300 hover:shadow-md hover:border-slate-300 group cursor-pointer`}>
                      <div className={`p-3 rounded-lg ${action.bgColor} w-fit mb-4`}>
                        <Icon className={`h-6 w-6 ${action.color}`} />
                      </div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {action.description}
                      </p>
                      <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all mt-3" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-xl">Recent Invoices</CardTitle>
              <CardDescription>Your latest invoice activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <FileText className="h-4 w-4 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">No recent invoices</p>
                      <p className="text-xs text-slate-500">Create your first invoice</p>
                    </div>
                  </div>
                </div>
              </div>
              <Link href="/dashboard/invoices">
                <Button variant="outline" className="w-full mt-4 border-teal-200 text-teal-600 hover:bg-teal-50">
                  View All Invoices
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-xl">Recent Clients</CardTitle>
              <CardDescription>Your latest client additions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-100 rounded-lg">
                      <Users className="h-4 w-4 text-cyan-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">No recent clients</p>
                      <p className="text-xs text-slate-500">Add your first client</p>
                    </div>
                  </div>
                </div>
              </div>
              <Link href="/dashboard/clients">
                <Button variant="outline" className="w-full mt-4 border-cyan-200 text-cyan-600 hover:bg-cyan-50">
                  View All Clients
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
