
export interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  country?: string;
  companyName?: string;
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  companyName?: string;
  phone?: string;
}

// Client Types
export interface Client {
  id: number;
  clientNumber: string;
  userId: number;
  name: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientFormData {
  name: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
}

// Product Types
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  unit?: string;
  sku?: string;
  category?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export interface ProductFormData {
  name: string;
  description?: string;
  price: number;
  quantity?: number;
  unit?: string;
  sku?: string;
  category?: string;
}

// Invoice Types
export type InvoiceStatus = "DRAFT" | "PENDING" | "SENT" | "PAID" | "OVERDUE" | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAID" | "OVERDUE";
export type PaymentMethod = "BANK_TRANSFER" | "PAYMENT_GATEWAY";

export interface InvoiceItem {
  id?: number;
  productId?: number | null;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  clientId: number;
  client?: Client;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  notes?: string;
  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentDate?: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export interface InvoiceFormData {
  clientId: number;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  tax?: number;
  discount?: number;
  notes?: string;
  paymentMethod?: PaymentMethod;
}

// Filter & Pagination Types
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface InvoiceFilters {
  status?: InvoiceStatus;
  clientId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  sortBy?: "invoiceNumber" | "issueDate" | "dueDate" | "total" | "status";
  sortOrder?: "asc" | "desc";
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}
