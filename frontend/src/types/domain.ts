export type DepartmentSiteStatus = "draft" | "active" | "inactive";
export type ContentStatus = "draft" | "published" | "unpublished";
export type PublicationType = "berita" | "artikel" | "opini";
export type AgendaTiming = "upcoming" | "past";
export type ProgramStatus = "berjalan" | "terjadwal" | "selesai";

export interface MovementPillar {
  number: string;
  title: string;
  description: string;
  theme: "white" | "dark" | "yellow";
  highlights: string[];
}

export interface ChairmanValue {
  emoji: string;
  title: string;
  subtitle: string;
  variant: "white" | "green" | "yellow";
}

export interface OrganizationProfile {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  periodLabel: string;
  tagline: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  heroChips: string[];
  history: string;
  vision: string;
  missions: string[];
  milestones: { year: string; title: string; description: string }[];
  chairman: {
    name: string;
    position: string;
    period: string;
    photoUrl: string;
    greetingLead: string;
    quoteBeforeMark: string;
    quoteMarks: string[];
    quoteAfterMark: string;
    values: ChairmanValue[];
    closing: string;
  };
  pillars: MovementPillar[];
  contact: {
    address: string;
    city: string;
    email: string;
    whatsapp: string;
    whatsappDisplay: string;
    officeHours: string;
    socials: {
      instagram: string;
      youtube: string;
      x: string;
      tiktok: string;
    };
  };
}

export interface OrganizationPeriod {
  id: number;
  name: string;
  startYear: number;
  endYear: number;
  isActive: boolean;
}

export interface Member {
  id: number;
  periodId: number;
  departmentId: number | null;
  name: string;
  position: string;
  roleTier: "ketua" | "sekretaris" | "bendahara" | "ketua_bidang" | "sekretaris_bidang" | "anggota";
  institution?: string;
  photoUrl?: string;
  sortOrder: number;
}

export interface DepartmentSite {
  id: number;
  departmentId: number;
  subdomain: string;
  status: DepartmentSiteStatus;
  tagline: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  focusAreas: string[];
}

export interface DepartmentProgram {
  id: number;
  departmentId: number;
  title: string;
  summary: string;
  timeline: string;
  targetAudience: string;
  status: ProgramStatus;
  flagship: boolean;
}

export interface Department {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  code: string;
  emoji: string;
  description: string;
  sortOrder: number;
  site: DepartmentSite;
  members: Member[];
  programs: DepartmentProgram[];
}

export interface Publication {
  id: number;
  departmentId: number | null;
  departmentName: string;
  departmentSlug: string | null;
  type: PublicationType;
  category: string;
  title: string;
  slug: string;
  excerpt: string;
  tldr: string;
  paragraphs: string[];
  featuredImage: string;
  imageCaption: string;
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  views: number;
  status: ContentStatus;
  publishedAt: string;
  publishedLabel: string;
}

export interface Agenda {
  id: number;
  departmentId: number | null;
  departmentName: string;
  departmentSlug: string | null;
  title: string;
  slug: string;
  category: string;
  description: string;
  organizerName: string;
  location: string;
  dayNumber: string;
  monthYear: string;
  timeRange: string;
  startAt: string;
  timing: AgendaTiming;
  countdownLabel: string;
  registrationUrl?: string;
  posterUrl: string;
  status: ContentStatus;
}

export interface GalleryItem {
  id: number;
  departmentId: number | null;
  departmentName: string;
  departmentSlug: string | null;
  title: string;
  description: string;
  category: string;
  dateLabel: string;
  imageUrl: string;
  featured?: boolean;
  status: ContentStatus;
}

export interface DigitalLibraryItem {
  id: number;
  departmentId: number | null;
  departmentName: string;
  departmentSlug: string | null;
  title: string;
  category: string;
  year: string;
  author: string;
  fileSize: string;
  pages: number;
  summary: string;
  downloadUrl: string;
}

export interface PublicKpiIndicator {
  id: number;
  code: string;
  departmentId: number | null;
  departmentName: string;
  departmentSlug: string | null;
  periodName: string;
  name: string;
  unit: string;
  targetValue: number;
  realizationValue: number;
  percentage: number;
  verifiedAt: string;
  verifiedBy: string;
  isPublic: true;
  verificationStatus: "approved";
  note: string;
}
