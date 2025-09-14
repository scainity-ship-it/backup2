
"use client";

import * as React from "react";
import { AdminSidebar } from "@/components/admin-sidebar";
import { AdminHeader } from "@/components/admin-header";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={false}>
      <div className="flex h-screen w-full flex-col bg-background text-foreground">
        <AdminHeader />
        <div className="flex flex-1 overflow-hidden">
          <AdminSidebar />
          <main
            className={cn(
              "flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 ml-0 md:ml-[3.5rem] group-data-[state=expanded]:md:ml-[15rem] transition-[margin-left] duration-300 ease-in-out",
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}