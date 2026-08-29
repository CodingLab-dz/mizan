"use client";

import { useState } from "react";
import DashboardHeader from "./dashboardheader";
import DashboardSidebar from "./dashboardsidebar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f9f8] text-[#10282b]"
    >
      {/* Header */}
      <DashboardHeader
        onMenuClick={() => setSidebarOpen(true)}
      />

      {/* Sidebar */}
      <DashboardSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main */}
      <main className="pt-[76px] lg:pr-[280px]">
        <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}