import {
  AGENDAS,
  DEPARTMENTS,
  DIGITAL_LIBRARIES,
  GALLERIES,
  ORGANIZATION_MEMBERS,
  ORGANIZATION_PERIODS,
  ORGANIZATION_PROFILE,
  PUBLIC_KPIS,
  PUBLICATIONS,
} from "@/lib/data/seed-data";
import type {
  Agenda,
  Department,
  DigitalLibraryItem,
  GalleryItem,
  Member,
  OrganizationPeriod,
  OrganizationProfile,
  Publication,
  PublicationType,
  PublicKpiIndicator,
} from "@/types/domain";

/**
 * Typed Content Repository Abstraction.
 * Tahap 1 membaca dari seed-data.ts; Tahap 2 mengganti sumber ke Laravel REST API (/api/v1/public/*)
 * tanpa mengubah komponen UI ataupun halaman App Router.
 */

export function getOrganizationProfile(): OrganizationProfile {
  return ORGANIZATION_PROFILE;
}

export function getOrganizationPeriods(): OrganizationPeriod[] {
  return ORGANIZATION_PERIODS;
}

export function getOrganizationMembers(periodId?: number): Member[] {
  const targetPeriod = periodId ?? ORGANIZATION_PERIODS.find((p) => p.isActive)?.id ?? 1;
  return ORGANIZATION_MEMBERS.filter((m) => m.periodId === targetPeriod).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getDepartments(): Department[] {
  return [...DEPARTMENTS].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getDepartmentBySlug(slug: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.slug.toLowerCase() === slug.toLowerCase());
}

export function getPublications(filters?: {
  departmentSlug?: string | "pw" | "all";
  type?: PublicationType | "all";
  category?: string;
  query?: string;
}): Publication[] {
  return PUBLICATIONS.filter((pub) => {
    if (pub.status !== "published") return false;
    if (filters?.departmentSlug && filters.departmentSlug !== "all") {
      if (filters.departmentSlug === "pw") {
        if (pub.departmentSlug !== null) return false;
      } else if (pub.departmentSlug !== filters.departmentSlug) {
        return false;
      }
    }
    if (filters?.type && filters.type !== "all" && pub.type !== filters.type) {
      return false;
    }
    if (filters?.category && filters.category !== "Semua" && pub.category !== filters.category) {
      return false;
    }
    if (filters?.query && filters.query.trim()) {
      const q = filters.query.toLowerCase().trim();
      const hay = `${pub.title} ${pub.excerpt} ${pub.departmentName} ${pub.category} ${pub.authorName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getPublicationBySlug(slug: string): Publication | undefined {
  return PUBLICATIONS.find((p) => p.slug === slug && p.status === "published");
}

export function getAgendas(filters?: {
  departmentSlug?: string | "pw" | "all";
  category?: string;
}): Agenda[] {
  return AGENDAS.filter((agenda) => {
    if (agenda.status !== "published") return false;
    if (filters?.departmentSlug && filters.departmentSlug !== "all") {
      if (filters.departmentSlug === "pw") {
        if (agenda.departmentSlug !== null) return false;
      } else if (agenda.departmentSlug !== filters.departmentSlug) {
        return false;
      }
    }
    if (filters?.category && filters.category !== "Semua" && agenda.category !== filters.category) {
      return false;
    }
    return true;
  });
}

export function getGalleries(filters?: {
  departmentSlug?: string | "pw" | "all";
  category?: string;
}): GalleryItem[] {
  return GALLERIES.filter((item) => {
    if (item.status !== "published") return false;
    if (filters?.departmentSlug && filters.departmentSlug !== "all") {
      if (filters.departmentSlug === "pw") {
        if (item.departmentSlug !== null) return false;
      } else if (item.departmentSlug !== filters.departmentSlug) {
        return false;
      }
    }
    if (filters?.category && filters.category !== "Semua" && item.category !== filters.category) {
      return false;
    }
    return true;
  });
}

export function getDigitalLibraries(filters?: {
  departmentSlug?: string | "all";
  category?: string;
  query?: string;
}): DigitalLibraryItem[] {
  return DIGITAL_LIBRARIES.filter((item) => {
    if (filters?.departmentSlug && filters.departmentSlug !== "all") {
      if (item.departmentSlug !== filters.departmentSlug) return false;
    }
    if (filters?.category && filters.category !== "Semua" && item.category !== filters.category) {
      return false;
    }
    if (filters?.query && filters.query.trim()) {
      const q = filters.query.toLowerCase().trim();
      const hay = `${item.title} ${item.summary} ${item.author} ${item.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/**
 * BR-12 & BR-13: Hanya KPI berstatus approved & isPublic === true yang dikembalikan.
 * Bukti pendukung privat tidak pernah terekspos pada repository publik.
 */
export function getPublicKpis(departmentSlug?: string | "pw" | "all"): PublicKpiIndicator[] {
  return PUBLIC_KPIS.filter((kpi) => {
    if (!kpi.isPublic || kpi.verificationStatus !== "approved") return false;
    if (!departmentSlug || departmentSlug === "all") return true;
    if (departmentSlug === "pw") return kpi.departmentSlug === null;
    return kpi.departmentSlug === departmentSlug;
  });
}
