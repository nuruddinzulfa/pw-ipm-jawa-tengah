import { notFound } from "next/navigation";
import React from "react";
import { Footer } from "@/components/layout/Footer";
import { SubsiteNavbar } from "@/components/layout/SubsiteNavbar";
import {
  getDepartmentBySlug,
  getDepartments,
  getOrganizationProfile,
} from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

interface SubsiteLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export default async function DepartmentSubsiteLayout({ children, params }: SubsiteLayoutProps) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

  const profile = getOrganizationProfile();
  const departments = getDepartments();
  const { basePath, mainSiteHref } = await getSubsiteLinkContext(slug);

  return (
    <div className="flex min-h-screen flex-col">
      <SubsiteNavbar department={dept} basePath={basePath} mainSiteHref={mainSiteHref} />
      <main id="konten-utama" className="flex-1">
        {children}
      </main>
      <Footer profile={profile} departments={departments} />
    </div>
  );
}
