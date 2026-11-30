import React, { Suspense } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50/40 via-white to-slate-50 text-slate-900">
      <Suspense fallback={<div className="h-16 bg-white border-b border-amber-100" />}>
        <Navbar />
      </Suspense>
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
