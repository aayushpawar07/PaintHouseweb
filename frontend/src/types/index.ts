export type AvailabilityStatus =
  | 'IN_STOCK'
  | 'ENQUIRE_AVAILABILITY'
  | 'OUT_OF_STOCK';

export type UsageArea = 'INTERIOR' | 'EXTERIOR' | 'INTERIOR_EXTERIOR' | 'WOOD_METAL' | 'SURFACE_PREP' | 'TOOLS';

export interface Brand {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  officialUrl: string;
  logoUrl?: string;
  featured: boolean;
  authorizedDealer: boolean;
  active: boolean;
}

export interface Category {
  id: number;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  active: boolean;
}

export interface ProductVariant {
  id: number;
  sizeLabel: string;
  unit: string;
  price?: number | null;
  stockQuantity: number;
  availabilityStatus: AvailabilityStatus;
}

export interface ProductImage {
  id: number;
  imageUrl: string;
  altText: string;
  primaryImage: boolean;
  displayOrder: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  brandId: number;
  brandName: string;
  brandSlug: string;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  paintType: string;
  usageArea: UsageArea;
  finish: string;
  shortDescription: string;
  detailedDescription: string;
  surfaceSuitability: string;
  coverage: string;
  applicationInstructions: string;
  officialReferenceUrl: string;
  featured: boolean;
  active: boolean;
  availabilityStatus: AvailabilityStatus;
  variants: ProductVariant[];
  images: ProductImage[];
}

export interface PaintColour {
  id: number;
  name: string;
  code: string;
  hexCode: string;
  family: string;
  trending: boolean;
  recommendedRoom: string;
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  discountText: string;
  bannerImageUrl?: string;
  startDate: string;
  expiryDate: string;
  active: boolean;
}

export interface ShopSettings {
  shopName: string;
  ownerName?: string;
  tagline: string;
  locationShort: string;
  address: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  openingHours: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  priceDisplayNote: string;
}

export interface EnquiryPayload {
  customerName: string;
  phone: string;
  email?: string;
  productId?: number;
  productName?: string;
  paintColourName?: string;
  message: string;
  preferredContactMethod?: 'WHATSAPP' | 'PHONE' | 'EMAIL';
}

export interface Enquiry extends EnquiryPayload {
  id: number;
  status: 'NEW' | 'CONTACTED' | 'QUOTED' | 'CLOSED';
  createdAt: string;
}
