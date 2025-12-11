"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/src/components/ui/dialog";
import { X, Building2, User, Calendar, CreditCard, FileText } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface InvoiceItem {
  id?: number;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

interface Client {
  id: number;
  name: string;
  email: string;
  address?: string;
  city?: string;
  country?: string;
  phoneNumber?: string;
}

interface User {
  id: number;
  name?: string;
  email: string;
  companyName?: string;
  address?: string;
  city?: string;
  country?: string;
  phoneNumber?: string;
}

interface Invoice {
  id: number;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  status: string;
  paymentStatus: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  notes?: string;
  client?: Client;
  user?: User;
  items: InvoiceItem[];
}

interface InvoicePreviewModalProps {
  invoice: Invoice | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InvoicePreviewModal({
  invoice,
  isOpen,
  onClose,
}: InvoicePreviewModalProps) {
  if (!invoice) return null;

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

  const getStatusBadge = (status: string) => {
    const statusColors: { [key: string]: string } = {
      DRAFT: "bg-gray-100 text-gray-800",
      PENDING: "bg-yellow-100 text-yellow-800",
      SENT: "bg-blue-100 text-blue-800",
      PAID: "bg-green-100 text-green-800",
      OVERDUE: "bg-red-100 text-red-800",
      CANCELLED: "bg-red-100 text-red-800",
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status] || "bg-gray-100 text-gray-800"}`}>
        {status}
      </span>
    );
  };

  const getPaymentStatusBadge = (status: string) => {
    const statusColors: { [key: string]: string } = {
      PENDING: "bg-yellow-100 text-yellow-800",
      PAID: "bg-green-100 text-green-800",
      OVERDUE: "bg-red-100 text-red-800",
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status] || "bg-gray-100 text-gray-800"}`}>
        {status}
      </span>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-teal-600 flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Invoice Preview
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Invoice Content */}
        <div className="bg-white p-8 rounded-lg border-2 border-gray-200">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold text-teal-600 mb-2">INVOICE</h1>
              <p className="text-gray-600 text-lg">{invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <div className="mb-2">{getStatusBadge(invoice.status)}</div>
              <div>{getPaymentStatusBadge(invoice.paymentStatus)}</div>
            </div>
          </div>

          {/* Company & Client Info */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* From */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="h-5 w-5 text-teal-600" />
                <h3 className="font-semibold text-gray-700">From:</h3>
              </div>
              <div className="text-gray-600">
                <p className="font-semibold text-gray-900">
                  {invoice.user?.companyName || invoice.user?.name || "Your Company"}
                </p>
                {invoice.user?.email && <p>{invoice.user.email}</p>}
                {invoice.user?.address && <p>{invoice.user.address}</p>}
                {invoice.user?.city && invoice.user?.country && (
                  <p>{invoice.user.city}, {invoice.user.country}</p>
                )}
                {invoice.user?.phoneNumber && <p>{invoice.user.phoneNumber}</p>}
              </div>
            </div>

            {/* To */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <User className="h-5 w-5 text-teal-600" />
                <h3 className="font-semibold text-gray-700">Bill To:</h3>
              </div>
              <div className="text-gray-600">
                <p className="font-semibold text-gray-900">{invoice.client?.name || "N/A"}</p>
                <p>{invoice.client?.email || "N/A"}</p>
                {invoice.client?.address && <p>{invoice.client.address}</p>}
                {invoice.client?.city && invoice.client?.country && (
                  <p>{invoice.client.city}, {invoice.client.country}</p>
                )}
                {invoice.client?.phoneNumber && <p>{invoice.client.phoneNumber}</p>}
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b-2 border-gray-200">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-teal-600" />
              <div>
                <p className="text-sm text-gray-600">Issue Date</p>
                <p className="font-semibold text-gray-900">{formatDate(invoice.issueDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="font-semibold text-gray-900">{formatDate(invoice.dueDate)}</p>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-teal-600">
                  <th className="text-left py-3 text-gray-700 font-semibold">Description</th>
                  <th className="text-center py-3 text-gray-700 font-semibold">Quantity</th>
                  <th className="text-right py-3 text-gray-700 font-semibold">Unit Price</th>
                  <th className="text-right py-3 text-gray-700 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200">
                    <td className="py-4 text-gray-800">{item.description}</td>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-right text-gray-600">{formatCurrency(item.unitPrice)}</td>
                    <td className="py-4 text-right font-semibold text-gray-900">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-80">
              <div className="flex justify-between py-2 text-gray-600">
                <span>Subtotal:</span>
                <span className="font-semibold">{formatCurrency(invoice.subtotal)}</span>
              </div>
              {invoice.tax > 0 && (
                <div className="flex justify-between py-2 text-gray-600">
                  <span>Tax:</span>
                  <span className="font-semibold">{formatCurrency(invoice.tax)}</span>
                </div>
              )}
              {invoice.discount > 0 && (
                <div className="flex justify-between py-2 text-gray-600">
                  <span>Discount:</span>
                  <span className="font-semibold text-red-600">-{formatCurrency(invoice.discount)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 text-lg border-t-2 border-gray-300 mt-2">
                <span className="font-bold text-gray-900">Total:</span>
                <span className="font-bold text-teal-600">{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">Notes:</h4>
              <p className="text-gray-600 text-sm whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-300 hover:bg-gray-100"
          >
            Close
          </Button>
          <Button
            onClick={() => window.print()}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            Print Invoice
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
