"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Send,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Invoice, InvoiceStatus, PaymentStatus } from "@/src/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import InvoicePreviewModal from "@/src/components/InvoicePreviewModal";

export default function InvoicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [sendingInvoice, setSendingInvoice] = useState<number | null>(null);
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, [searchQuery, statusFilter]);

  const fetchInvoices = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get("/api/invoices", {
        params: {
          search: searchQuery || undefined,
          status: statusFilter !== "all" ? statusFilter : undefined,
        },
      });

      let invoicesData: Invoice[] = [];

      if (response.data.data) {
        if (Array.isArray(response.data.data)) {
          invoicesData = response.data.data;
        } else if (response.data.data.invoices && Array.isArray(response.data.data.invoices)) {
          invoicesData = response.data.data.invoices;
        }
      } else if (response.data.invoices && Array.isArray(response.data.invoices)) {
        invoicesData = response.data.invoices;
      } else if (Array.isArray(response.data)) {
        invoicesData = response.data;
      }

      setInvoices(invoicesData);
    } catch (error: any) {
      toast.error("Failed to load invoices");
      setInvoices([]);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePaymentStatus = async (invoiceId: number, newStatus: PaymentStatus) => {
    setUpdatingStatus(invoiceId);
    try {
      await axiosInstance.patch(`/api/invoices/${invoiceId}/payment-status`, {
        paymentStatus: newStatus,
      });

      toast.success(`Payment status updated to ${newStatus}`);
      fetchInvoices(); // Refresh the list
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update payment status");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const sendInvoiceEmail = async (invoiceId: number) => {
    setSendingInvoice(invoiceId);
    try {
      await axiosInstance.post(`/api/invoices/${invoiceId}/send`);
      toast.success("Invoice sent successfully to client email");
      fetchInvoices();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send invoice");
    } finally {
      setSendingInvoice(null);
    }
  };

  const handlePreviewInvoice = async (invoiceId: number) => {
    try {
      const response = await axiosInstance.get(`/api/invoices/${invoiceId}`);

      let invoiceData: Invoice | null = null;

      if (response.data.data) {
        if (response.data.data.invoice) {
          invoiceData = response.data.data.invoice;
        } else {
          invoiceData = response.data.data;
        }
      } else if (response.data.invoice) {
        invoiceData = response.data.invoice;
      } else {
        invoiceData = response.data;
      }

      if (invoiceData) {
        setPreviewInvoice(invoiceData);
        setIsPreviewOpen(true);
      } else {
        toast.error("Failed to load invoice details");
      }
    } catch (error: any) {
      toast.error("Failed to load invoice details");
    }
  };

  const getPaymentStatusIcon = (status: PaymentStatus) => {
    switch (status) {
      case "PAID":
        return <CheckCircle2 className="h-3 w-3" />;
      case "PENDING":
        return <Clock className="h-3 w-3" />;
      case "OVERDUE":
        return <AlertCircle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  const getStatusBadge = (status: InvoiceStatus) => {
    const variants: Record<InvoiceStatus, { variant: any; label: string }> = {
      PAID: { variant: "default", label: "Paid" },
      PENDING: { variant: "secondary", label: "Pending" },
      SENT: { variant: "secondary", label: "Sent" },
      OVERDUE: { variant: "destructive", label: "Overdue" },
      DRAFT: { variant: "outline", label: "Draft" },
      CANCELLED: { variant: "destructive", label: "Cancelled" },
    };

    const config = variants[status] || variants.PENDING;
    return (
      <Badge variant={config.variant as any}>{config.label}</Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <FileText className="h-8 w-8 text-teal-600" />
              Invoices
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage and track all your invoices
            </p>
          </div>
          <Link href="/dashboard/invoices/create">
            <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30">
              <Plus className="mr-2 h-4 w-4" />
              Create Invoice
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-teal-500 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription>Total Invoices</CardDescription>
              <CardTitle className="text-3xl text-teal-600">
                {invoices.length}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-green-500 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription>Paid</CardDescription>
              <CardTitle className="text-3xl text-green-600">
                {invoices.filter((inv) => inv.paymentStatus === "PAID").length}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-yellow-500 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription>Pending</CardDescription>
              <CardTitle className="text-3xl text-yellow-600">
                {invoices.filter((inv) => inv.paymentStatus === "PENDING").length}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-red-500 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription>Overdue</CardDescription>
              <CardTitle className="text-3xl text-red-600">
                {invoices.filter((inv) => inv.paymentStatus === "OVERDUE").length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Filter Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search by invoice number or client..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="SENT">Sent</SelectItem>
                  <SelectItem value="PAID">Paid</SelectItem>
                  <SelectItem value="OVERDUE">Overdue</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Invoice List</CardTitle>
            <CardDescription>
              A list of all your invoices including client, amount, and status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status Doc</TableHead>
                  <TableHead>Status Payment</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
                        <p className="text-slate-500">Loading invoices...</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : invoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex flex-col items-center gap-2 text-slate-500">
                        <FileText className="h-12 w-12 text-slate-300" />
                        <p className="font-medium">No invoices found</p>
                        <p className="text-sm">
                          {searchQuery || statusFilter !== "all"
                            ? "Try adjusting your filters"
                            : "Create your first invoice to get started"}
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">
                        {invoice.invoiceNumber}
                      </TableCell>
                      <TableCell>{invoice.client?.name || "-"}</TableCell>
                      <TableCell>{formatDate(invoice.issueDate)}</TableCell>
                      <TableCell>{formatDate(invoice.dueDate)}</TableCell>
                      <TableCell className="font-semibold">
                        {formatCurrency(Number(invoice.total))}
                      </TableCell>
                      <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="flex items-center gap-1 cursor-pointer">
                              {getStatusBadge(invoice.paymentStatus)}
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start">
                            <DropdownMenuItem
                              onClick={() => updatePaymentStatus(invoice.id, "PENDING")}
                              disabled={updatingStatus === invoice.id}
                              className="flex items-center gap-2"
                            >
                              <Clock className="h-4 w-4 text-yellow-600" />
                              <span>Mark as Pending</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => updatePaymentStatus(invoice.id, "PAID")}
                              disabled={updatingStatus === invoice.id}
                              className="flex items-center gap-2"
                            >
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                              <span>Mark as Paid</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => updatePaymentStatus(invoice.id, "OVERDUE")}
                              disabled={updatingStatus === invoice.id}
                              className="flex items-center gap-2"
                            >
                              <AlertCircle className="h-4 w-4 text-red-600" />
                              <span>Mark as Overdue</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePreviewInvoice(invoice.id)}
                            className="hover:text-teal-600 hover:bg-teal-50"
                            title="Preview invoice"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => sendInvoiceEmail(invoice.id)}
                            disabled={sendingInvoice === invoice.id || invoice.status === "SENT"}
                            className="hover:text-purple-600 hover:bg-purple-50 disabled:opacity-50"
                            title={invoice.status === "SENT" ? "Invoice already sent" : "Send invoice to client email"}
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                          <Link href={`/dashboard/invoices/${invoice.id}/edit`}>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="hover:text-orange-600 hover:bg-orange-50"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Preview Modal */}
      <InvoicePreviewModal
        invoice={previewInvoice}
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewInvoice(null);
        }}
      />
    </div>
  );
}
