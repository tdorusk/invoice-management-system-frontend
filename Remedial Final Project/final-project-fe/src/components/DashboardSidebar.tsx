"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  User,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import Cookies from "js-cookie";

export const DashboardSidebar = () => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Invoices",
      href: "/dashboard/invoices",
      icon: FileText,
    },
    {
      name: "Clients",
      href: "/dashboard/clients",
      icon: Users,
    },
    {
      name: "Products",
      href: "/dashboard/products",
      icon: Package,
    },
    {
      name: "Profile",
      href: "/dashboard/profile",
      icon: User,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border-2 border-teal-200 hover:bg-teal-50 transition-colors"
      >
        {isMobileOpen ? (
          <X className="h-5 w-5 text-teal-600" />
        ) : (
          <Menu className="h-5 w-5 text-teal-600" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen w-64 bg-white border-r-2 border-gray-100 shadow-lg
          transform transition-transform duration-300 ease-in-out z-40
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full">
          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200 group relative
                    ${
                      active
                        ? "bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700 font-medium"
                        : "text-gray-600 hover:bg-teal-50 hover:text-teal-600"
                    }
                  `}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      active ? "text-teal-600" : "text-gray-400 group-hover:text-teal-600"
                    }`}
                  />
                  <span className="flex-1">{item.name}</span>
                  {active && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-600 to-cyan-600 rounded-l-full" />
                  )}
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      active ? "text-teal-600" : "text-gray-300 group-hover:text-teal-600"
                    } ${active ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t-2 border-gray-100">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 hover:border-red-300"
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                Cookies.remove("token");
                window.location.href = "/";
              }}
            >
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Spacer for desktop */}
      <div className="hidden lg:block w-64 flex-shrink-0" />
    </>
  );
};
