export interface Firm {
  id: string;
  name: string;
  ico: string;
  contactPerson: string;
  email: string;
  phone: string;
  categories: string[];
  district: string;
  tier: "basic" | "premium" | "business";
  website: string;
  description: string;
  verified: boolean;
  rating: number;
  photos: string[];
  createdAt: string;
}

export interface Registration {
  id: string;
  firmName: string;
  contactPerson: string;
  email: string;
  phone: string;
  ico: string;
  tier: "basic" | "premium" | "business";
  selectedCategories: string[];
  district: string;
  website: string;
  status: "pending" | "approved" | "rejected";
  note?: string;
  createdAt: string;
}

export interface Service {
  id: string;
  type: "3d_printing" | "abethandicap" | "business_club" | "marketing";
  title: string;
  clientName: string;
  description: string;
  status: "new" | "in_progress" | "completed" | "cancelled";
  value: number;
  progress?: number;
  createdAt: string;
  completedAt?: string;
}

export interface Activity {
  id: string;
  type: "firm_added" | "firm_upgraded" | "registration_pending" | "registration_approved" | "service_completed" | "milestone";
  title: string;
  description: string;
  timestamp: string;
  icon: string;
}

export interface KpiData {
  label: string;
  value: number;
  change: number;
  changeLabel: string;
  format: "number" | "currency" | "percentage" | "rating";
}

export interface AnalyticsData {
  visitorStats: { month: string; visitors: number; pageViews: number }[];
  tierBreakdown: { name: string; value: number; color: string }[];
  categoryStats: { category: string; count: number }[];
  districtStats: { district: string; firms: number }[];
}

export interface PricingTier {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export type CampaignStatus = "draft" | "scheduled" | "sent" | "cancelled";

export interface RecipientFilters {
  tiers: ("basic" | "premium" | "business")[];
  categories: string[];
  districts: string[];
  verifiedOnly: boolean;
}

export interface EmailCampaign {
  id: string;
  subject: string;
  body: string;
  status: CampaignStatus;
  recipientFilters: RecipientFilters;
  recipientCount: number;
  sourceServiceId?: string;
  sourceServiceTitle?: string;
  scheduledAt?: string;
  sentAt?: string;
  createdAt: string;
  updatedAt: string;
  openRate?: number;
  clickRate?: number;
  bounceRate?: number;
}

export type PostStatus = "draft" | "published" | "scheduled";

export interface CeskeVyrobkyPost {
  id: string;
  title: string;
  body: string;
  category: string;
  tags: string[];
  imageUrl: string;
  sourceUrl: string;
  seoTitle: string;
  seoDescription: string;
  status: PostStatus;
  publishedAt?: string;
  scheduledAt?: string;
  createdAt: string;
}

export interface AutomationFlow {
  id: string;
  name: string;
  trigger: "new_registration" | "tier_upgrade" | "scheduled" | "manual";
  triggerLabel: string;
  conditions: string[];
  action: string;
  emailTemplateId?: string;
  enabled: boolean;
  lastRun?: string;
  runsCount: number;
}

export interface ShopProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  salePrice?: number;
  imageUrl: string;
  category: "3d_tisk" | "kancelar" | "darky" | "hygiena" | "sluzby" | "potraviny";
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  createdAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  imageUrl: string;
  author: string;
  status: "draft" | "published" | "archived";
  publishedAt?: string;
  createdAt: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photoUrl: string;
  bio: string;
}
