import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getDepartments, getOrganizationProfile } from "@/lib/repositories/content-repository";

export default function MainSiteLayout({ children }: { children: React.ReactNode }) {
  const profile = getOrganizationProfile();
  const departments = getDepartments();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar departments={departments} />
      <main id="konten-utama" className="flex-1">
        {children}
      </main>
      <Footer profile={profile} departments={departments} />
    </div>
  );
}
