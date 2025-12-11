"use client";

import { UseFormReturn, Controller, useFieldArray } from "react-hook-form";
import { InvoiceFormData } from "@/src/app/auth/form/invoice";
import { Field, FieldLabel, FieldError } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import axiosInstance from "@/src/lib/axios";
import { Client, Product } from "@/src/types";

interface InvoiceFormProps {
  form: UseFormReturn<InvoiceFormData>;
  onSubmit: (data: InvoiceFormData) => void;
  isLoading: boolean;
}

export const InvoiceForm = ({ form, onSubmit, isLoading }: InvoiceFormProps) => {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingClients, setLoadingClients] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    fetchClients();
    fetchProducts();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await axiosInstance.get("/api/clients");

      let clientsData: Client[] = [];

      // Handle different response formats
      if (response.data.data) {
        if (Array.isArray(response.data.data.data)) {
          clientsData = response.data.data.data;
        }
        else if (Array.isArray(response.data.data)) {
          clientsData = response.data.data;
        }
        else if (response.data.data.clients && Array.isArray(response.data.data.clients)) {
          clientsData = response.data.data.clients;
        }
      }
      else if (response.data.clients && Array.isArray(response.data.clients)) {
        clientsData = response.data.clients;
      }
      else if (Array.isArray(response.data)) {
        clientsData = response.data;
      }

      setClients(clientsData);
    } catch (error) {
      console.error("Error fetching clients:", error);
    } finally {
      setLoadingClients(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axiosInstance.get("/api/products");

      let productsData: Product[] = [];

      if (response.data.data) {
        if (Array.isArray(response.data.data.data)) {
          productsData = response.data.data.data;
        }
        else if (Array.isArray(response.data.data)) {
          productsData = response.data.data;
        }
        else if (response.data.data.products && Array.isArray(response.data.data.products)) {
          productsData = response.data.data.products;
        }
      }
      else if (response.data.products && Array.isArray(response.data.products)) {
        productsData = response.data.products;
      }
      else if (Array.isArray(response.data)) {
        productsData = response.data;
      }

      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleProductSelect = (index: number, productId: string) => {
    const product = products.find((p) => p.id === parseInt(productId));
    if (product) {
      form.setValue(`items.${index}.productId`, product.id);
      form.setValue(`items.${index}.description`, product.name + (product.description ? ` - ${product.description}` : ""));
      form.setValue(`items.${index}.unitPrice`, product.price);
      calculateItemAmount(index);
    }
  };

  const calculateItemAmount = (index: number) => {
    const quantity = form.getValues(`items.${index}.quantity`);
    const unitPrice = form.getValues(`items.${index}.unitPrice`);
    const amount = quantity * unitPrice;
    form.setValue(`items.${index}.amount`, amount);
  };

  const calculateSubtotal = () => {
    const items = form.watch("items");
    return items.reduce((sum, item) => sum + (item.amount || 0), 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const tax = form.watch("tax") || 0;
    const discount = form.watch("discount") || 0;
    return subtotal + tax - discount;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Client & Date Information */}
      <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
        <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
          <CardTitle className="text-teal-700">Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <Controller
            control={form.control}
            name="clientId"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Client *</FieldLabel>
                <Select
                  onValueChange={(value) => field.onChange(parseInt(value))}
                  value={field.value?.toString()}
                  disabled={isLoading || loadingClients}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id.toString()}>
                        {client.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              control={form.control}
              name="issueDate"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Issue Date *</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="date"
                    disabled={isLoading}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="dueDate"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Due Date *</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="date"
                    disabled={isLoading}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </div>
        </CardContent>
      </Card>

      {/* Invoice Items */}
      <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
        <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
          <div className="flex items-center justify-between">
            <CardTitle className="text-teal-700">Invoice Items</CardTitle>
            <Button
              type="button"
              size="sm"
              onClick={() =>
                append({
                  productId: null,
                  description: "",
                  quantity: 1,
                  unitPrice: 0,
                  amount: 0,
                })
              }
              className="bg-teal-600 hover:bg-teal-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          {fields.map((field, index) => (
            <div key={field.id} className="p-4 border-2 border-slate-200 rounded-lg space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-700">Item {index + 1}</h4>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(index)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel>Select Product (Optional)</FieldLabel>
                    <Select
                      onValueChange={(value) => handleProductSelect(index, value)}
                      disabled={isLoading || loadingProducts}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a product" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.id.toString()}>
                            {product.name} - {formatCurrency(product.price)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Controller
                    control={form.control}
                    name={`items.${index}.description`}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Description *</FieldLabel>
                        <Input {...field} disabled={isLoading} placeholder="Item description" />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Controller
                    control={form.control}
                    name={`items.${index}.quantity`}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Quantity *</FieldLabel>
                        <Input
                          {...field}
                          type="number"
                          min="1"
                          disabled={isLoading}
                          onChange={(e) => {
                            field.onChange(parseInt(e.target.value) || 1);
                            calculateItemAmount(index);
                          }}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name={`items.${index}.unitPrice`}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Unit Price *</FieldLabel>
                        <Input
                          {...field}
                          type="number"
                          step="1"
                          min="0"
                          disabled={isLoading}
                          value={field.value ?? ""}
                          onChange={(e) => {
                            const value = e.target.value;
                            field.onChange(value === "" ? 0 : parseFloat(value));
                            calculateItemAmount(index);
                          }}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />

                  <Field>
                    <FieldLabel>Amount</FieldLabel>
                    <Input
                      value={formatCurrency(form.watch(`items.${index}.amount`) || 0)}
                      disabled
                      className="bg-slate-50"
                    />
                  </Field>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Tax & Discount */}
      <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
        <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
          <CardTitle className="text-teal-700">Tax, Discount & Payment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Controller
              control={form.control}
              name="tax"
              render={({ field }) => (
                <Field>
                  <FieldLabel>Tax Amount (IDR)</FieldLabel>
                  <Input
                    {...field}
                    type="number"
                    step="0.01"
                    min="0"
                    disabled={isLoading}
                    value={field.value ?? ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(value === "" ? 0 : parseFloat(value));
                    }}
                  />
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="discount"
              render={({ field }) => (
                <Field>
                  <FieldLabel>Discount (IDR)</FieldLabel>
                  <Input
                    {...field}
                    type="number"
                    step="0.01"
                    min="0"
                    disabled={isLoading}
                    value={field.value ?? ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(value === "" ? 0 : parseFloat(value));
                    }}
                  />
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <Field>
                  <FieldLabel>Payment Method</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                      <SelectItem value="PAYMENT_GATEWAY">Payment Gateway</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
          </div>

          {/* Summary */}
          <div className="mt-6 p-4 bg-slate-50 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span className="font-medium">{formatCurrency(calculateSubtotal())}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax:</span>
              <span className="font-medium">{formatCurrency(form.watch("tax") || 0)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Discount:</span>
              <span className="font-medium">-{formatCurrency(form.watch("discount") || 0)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span className="text-teal-600">{formatCurrency(calculateTotal())}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
        <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
          <CardTitle className="text-teal-700">Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Controller
            control={form.control}
            name="notes"
            render={({ field }) => (
              <Field>
                <FieldLabel>Notes</FieldLabel>
                <Textarea {...field} disabled={isLoading} placeholder="Additional notes..." rows={4} />
              </Field>
            )}
          />
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex gap-4 justify-end pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
          disabled={isLoading}
          className="border-2 hover:border-slate-300 hover:bg-slate-50"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating...
            </span>
          ) : (
            "Create Invoice"
          )}
        </Button>
      </div>
    </form>
  );
};

export default InvoiceForm;
