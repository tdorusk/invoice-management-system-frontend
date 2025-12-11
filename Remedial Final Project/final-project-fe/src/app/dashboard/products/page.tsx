"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Plus, Search, Edit, Trash2, Package, DollarSign } from "lucide-react";
import Link from "next/link";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Product } from "@/src/types";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    productId: number | null;
    productName: string;
  }>({
    open: false,
    productId: null,
    productName: "",
  });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [page, search]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get("/api/products", {
        params: {
          page,
          limit: 10,
          search,
        },
      });

      let productsData: Product[] = [];
      let totalPagesData: number = 1;

      if (response.data.data) {
        if (Array.isArray(response.data.data.data)) {
          productsData = response.data.data.data;
          totalPagesData = response.data.data.meta?.totalPages || 1;
        } else if (Array.isArray(response.data.data)) {
          productsData = response.data.data;
          totalPagesData = response.data.meta?.totalPages || 1;
        } else if (response.data.data.products && Array.isArray(response.data.data.products)) {
          productsData = response.data.data.products;
          totalPagesData = response.data.data.totalPages || 1;
        }
      } else if (response.data.products && Array.isArray(response.data.products)) {
        productsData = response.data.products;
        totalPagesData = response.data.totalPages || 1;
      } else if (Array.isArray(response.data)) {
        productsData = response.data;
        totalPagesData = 1;
      }

      if (!Array.isArray(productsData)) {
        console.error("Products data is not an array! Setting to empty array.");
        productsData = [];
      }

      setProducts(productsData);
      setTotalPages(totalPagesData);
    } catch (error: any) {
      toast.error("Failed to load products");
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = (product: Product) => {
    setDeleteDialog({
      open: true,
      productId: product.id,
      productName: product.name,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.productId) return;

    setIsDeleting(true);
    try {
      await axiosInstance.delete(`/api/products/${deleteDialog.productId}`);
      toast.success("Product deleted successfully");
      setDeleteDialog({ open: false, productId: null, productName: "" });
      fetchProducts();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Package className="h-8 w-8 text-teal-600" />
              Products
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage your product catalog
            </p>
          </div>
          <Link href="/dashboard/products/create">
            <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30">
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </Link>
        </div>

        {/* Stats Card */}
        <Card className="border-2 border-cyan-200 hover:shadow-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardDescription className="text-slate-600 font-medium">
                Total Products
              </CardDescription>
              <div className="p-2.5 rounded-lg bg-cyan-50">
                <Package className="h-5 w-5 text-cyan-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="text-3xl text-cyan-600">
              {products.length}
            </CardTitle>
          </CardContent>
        </Card>

        {/* Search */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Search Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search products by name, SKU, or category..."
                className="pl-10"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Product List</CardTitle>
            <CardDescription>
              A list of all your products including pricing and details
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
                <p className="text-slate-500 mt-4">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <div className="flex flex-col items-center gap-3 text-slate-500">
                  <Package className="h-16 w-16 text-slate-300" />
                  <p className="font-medium text-lg">No products found</p>
                  <p className="text-sm text-slate-400">
                    {search ? "Try adjusting your search" : "Create your first product to get started"}
                  </p>
                </div>
                {search ? (
                  <Button
                    variant="outline"
                    onClick={() => handleSearchChange("")}
                    className="mt-4 border-teal-200 text-teal-600 hover:bg-teal-50"
                  >
                    Clear search
                  </Button>
                ) : (
                  <Link href="/dashboard/products/create">
                    <Button className="mt-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Your First Product
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell>
                            {product.sku || <span className="text-slate-400">-</span>}
                          </TableCell>
                          <TableCell>
                            {product.category || <span className="text-slate-400">-</span>}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <DollarSign size={16} className="text-slate-400" />
                              {formatCurrency(product.price)}
                            </div>
                          </TableCell>
                          <TableCell>
                            {product.quantity || <span className="text-slate-400">-</span>}
                          </TableCell>
                          <TableCell>
                            {product.unit || <span className="text-slate-400">-</span>}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/dashboard/products/${product.id}/edit`}>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="hover:text-teal-600 hover:bg-teal-50"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </Link>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClick(product)}
                                className="hover:text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <Button
                      variant="outline"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-slate-500">
                      Page {page} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          open={deleteDialog.open}
          onOpenChange={(open) =>
            setDeleteDialog({ ...deleteDialog, open })
          }
          title="Delete Product"
          description={`Are you sure you want to delete "${deleteDialog.productName}"? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          confirmText="Delete"
          variant="destructive"
          isLoading={isDeleting}
        />
      </div>
    </div>
  );
};

export default ProductsPage;
