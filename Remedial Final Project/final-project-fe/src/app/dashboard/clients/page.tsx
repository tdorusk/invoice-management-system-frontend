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
import { Plus, Search, Edit, Trash2, Mail, Phone, Users } from "lucide-react";
import Link from "next/link";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { Client, PaginatedResponse } from "@/src/types";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";

const ClientsPage = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    clientId: number | null;
    clientName: string;
  }>({
    open: false,
    clientId: null,
    clientName: "",
  });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchClients();
  }, [page, search]);

  const fetchClients = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get("/api/clients", {
        params: {
          page,
          limit: 10,
          search,
        },
      });

      // Handle different response formats
      let clientsData: Client[] = [];
      let totalPagesData: number = 1;

      // Check if response has nested data object
      if (response.data.data) {
        if (Array.isArray(response.data.data.data)) {
          clientsData = response.data.data.data;
          totalPagesData = response.data.data.meta?.totalPages || 1;
        }
        else if (Array.isArray(response.data.data)) {
          clientsData = response.data.data;
          totalPagesData = response.data.meta?.totalPages || 1;
        }
        else if (response.data.data.clients && Array.isArray(response.data.data.clients)) {
          clientsData = response.data.data.clients;
          totalPagesData = response.data.data.totalPages || 1;
        }
      }
      // Format: { clients: [...] } - direct clients array
      else if (response.data.clients && Array.isArray(response.data.clients)) {
        clientsData = response.data.clients;
        totalPagesData = response.data.totalPages || 1;
      }
      // Format: direct array response [...]
      else if (Array.isArray(response.data)) {
        clientsData = response.data;
        totalPagesData = 1;
      }

      // Safety check - ensure it's always an array
      if (!Array.isArray(clientsData)) {
        console.error("Clients data is not an array! Setting to empty array.");
        clientsData = [];
      }

      setClients(clientsData);
      setTotalPages(totalPagesData);
    } catch (error: any) {
      toast.error("Failed to load clients");
      // Set empty array on error to prevent undefined
      setClients([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = (client: Client) => {
    setDeleteDialog({
      open: true,
      clientId: client.id,
      clientName: client.name,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.clientId) return;

    setIsDeleting(true);
    try {
      await axiosInstance.delete(`/api/clients/${deleteDialog.clientId}`);
      toast.success("Client deleted successfully");
      setDeleteDialog({ open: false, clientId: null, clientName: "" });
      fetchClients();
    } catch (error: any) {
      console.error("Error deleting client:", error);
      toast.error(error.response?.data?.message || "Failed to delete client");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1); // Reset to first page when searching
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Users className="h-8 w-8 text-teal-600" />
              Clients
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage your client information
            </p>
          </div>
          <Link href="/dashboard/clients/create">
            <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30">
              <Plus className="mr-2 h-4 w-4" />
              Add Client
            </Button>
          </Link>
        </div>

        {/* Stats Card */}
        <Card className="border-2 border-cyan-200 hover:shadow-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardDescription className="text-slate-600 font-medium">
                Total Clients
              </CardDescription>
              <div className="p-2.5 rounded-lg bg-cyan-50">
                <Users className="h-5 w-5 text-cyan-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="text-3xl text-cyan-600">
              {clients.length}
            </CardTitle>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Search Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search clients by name, email, or phone..."
                className="pl-10"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Clients Table */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Client List</CardTitle>
            <CardDescription>
              A list of all your clients including contact details and payment preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
                <p className="text-slate-500 mt-4">Loading clients...</p>
              </div>
            ) : clients.length === 0 ? (
              <div className="text-center py-12">
                <div className="flex flex-col items-center gap-3 text-slate-500">
                  <Users className="h-16 w-16 text-slate-300" />
                  <p className="font-medium text-lg">No clients found</p>
                  <p className="text-sm text-slate-400">
                    {search ? "Try adjusting your search" : "Create your first client to get started"}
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
                  <Link href="/dashboard/clients/create">
                    <Button className="mt-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Your First Client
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
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clients.map((client) => (
                        <TableRow key={client.id}>
                          <TableCell className="font-medium">{client.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Mail size={16} className="text-slate-400" />
                              {client.email}
                            </div>
                          </TableCell>
                          <TableCell>
                            {client.phoneNumber ? (
                              <div className="flex items-center gap-2">
                                <Phone size={16} className="text-slate-400" />
                                {client.phoneNumber}
                              </div>
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </TableCell>
                          <TableCell>{client.city || "-"}</TableCell>
                          <TableCell>{client.country || "-"}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/dashboard/clients/${client.id}/edit`}>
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
                                onClick={() => handleDeleteClick(client)}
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
          title="Delete Client"
          description={`Are you sure you want to delete "${deleteDialog.clientName}"? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          confirmText="Delete"
          variant="destructive"
          isLoading={isDeleting}
        />
      </div>
    </div>
  );
};

export default ClientsPage;
