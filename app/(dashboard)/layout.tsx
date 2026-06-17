"use client";

import Navbar from "@/components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen xl:flex">
      <div className={`flex-1`}>
        {/* Navbar */}
        <Navbar />
        {/* Page Content */}
        <div className="p-4 md:p-6 mx-auto max-w-(--breakpoint-2xl) ">
          {children}
        </div>
      </div>
    </div>
  );
}
