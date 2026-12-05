import React from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { KundliProvider } from "@/context/KundliContext";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <KundliProvider>
      <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-slate-900 selection:bg-amber-200 selection:text-slate-950">
        <Navbar />
        <div className="flex-1 md:pl-16">{children}</div>
        <div className="md:pl-16">
          <Footer />
        </div>
      </div>
    </KundliProvider>
  );
}
