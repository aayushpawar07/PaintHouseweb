import axios from 'axios';
import {
  Brand,
  Category,
  Enquiry,
  EnquiryPayload,
  Offer,
  PaintColour,
  Product,
  ShopSettings,
} from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('mph_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use((response) => {
  const contentType = String(response.headers?.['content-type'] || '');
  if (typeof response.data === 'string' || contentType.includes('text/html')) {
    return Promise.reject(new Error('Expected JSON API response, received non-JSON payload'));
  }
  return response;
});

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ProductQueryParams {
  search?: string;
  brandSlug?: string;
  categorySlug?: string;
  usageArea?: string;
  finish?: string;
  sizeLabel?: string;
  availabilityStatus?: string;
  featured?: boolean;
  sort?: string;
  page?: number;
  size?: number;
}

export interface DashboardMetrics {
  totalProducts: number;
  totalCategories: number;
  totalBrands: number;
  availableProducts: number;
  enquireAvailabilityProducts: number;
  outOfStockProducts: number;
  totalEnquiries: number;
  newEnquiries: number;
  recentEnquiries: Enquiry[];
}

export const publicApi = {
  getBootstrap: async () => {
    const [settings, brands, categories, colours, offers] = await Promise.all([
      apiClient.get<ShopSettings>('/public/settings'),
      apiClient.get<Brand[]>('/public/brands'),
      apiClient.get<Category[]>('/public/categories'),
      apiClient.get<PaintColour[]>('/public/colours'),
      apiClient.get<Offer[]>('/public/offers'),
    ]);
    return {
      settings: settings.data,
      brands: brands.data,
      categories: categories.data,
      colours: colours.data,
      offers: offers.data,
    };
  },

  getProducts: async (params: ProductQueryParams = {}) => {
    const res = await apiClient.get<PagedResponse<Product>>('/public/products', { params });
    return res.data;
  },

  getProductBySlug: async (slug: string) => {
    const res = await apiClient.get<Product>(`/public/products/${slug}`);
    return res.data;
  },

  submitEnquiry: async (payload: EnquiryPayload) => {
    const res = await apiClient.post<Enquiry>('/public/enquiries', payload);
    return res.data;
  },

  getSettings: async () => {
    const res = await apiClient.get<ShopSettings>('/public/settings');
    return res.data;
  },
};

export const adminApi = {
  login: async (username: string, password: string) => {
    const res = await apiClient.post<{ token: string; username: string; role: string }>(
      '/auth/login',
      { username, password }
    );
    return res.data;
  },

  getDashboard: async () => {
    const res = await apiClient.get<DashboardMetrics>('/admin/dashboard');
    return res.data;
  },

  getProducts: async () => {
    const res = await apiClient.get<Product[]>('/admin/products');
    return res.data;
  },

  createProduct: async (payload: Partial<Product>) => {
    const res = await apiClient.post<Product>('/admin/products', payload);
    return res.data;
  },

  updateProduct: async (id: number, payload: Partial<Product>) => {
    const res = await apiClient.put<Product>(`/admin/products/${id}`, payload);
    return res.data;
  },

  deleteProduct: async (id: number) => {
    await apiClient.delete(`/admin/products/${id}`);
  },

  uploadProductImage: async (id: number, file: File, primaryImage = false) => {
    const form = new FormData();
    form.append('file', file);
    form.append('primaryImage', String(primaryImage));
    const res = await apiClient.post(`/admin/products/${id}/images`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  getBrands: async () => {
    const res = await apiClient.get<Brand[]>('/admin/brands');
    return res.data;
  },

  saveBrand: async (brand: Partial<Brand>) => {
    if (brand.id) {
      const res = await apiClient.put<Brand>(`/admin/brands/${brand.id}`, brand);
      return res.data;
    }
    const res = await apiClient.post<Brand>('/admin/brands', brand);
    return res.data;
  },

  getCategories: async () => {
    const res = await apiClient.get<Category[]>('/admin/categories');
    return res.data;
  },

  saveCategory: async (category: Partial<Category>) => {
    if (category.id) {
      const res = await apiClient.put<Category>(`/admin/categories/${category.id}`, category);
      return res.data;
    }
    const res = await apiClient.post<Category>('/admin/categories', category);
    return res.data;
  },

  getOffers: async () => {
    const res = await apiClient.get<Offer[]>('/admin/offers');
    return res.data;
  },

  saveOffer: async (offer: Partial<Offer>) => {
    if (offer.id) {
      const res = await apiClient.put<Offer>(`/admin/offers/${offer.id}`, offer);
      return res.data;
    }
    const res = await apiClient.post<Offer>('/admin/offers', offer);
    return res.data;
  },

  getEnquiries: async () => {
    const res = await apiClient.get<Enquiry[]>('/admin/enquiries');
    return res.data;
  },

  updateEnquiryStatus: async (id: number, status: Enquiry['status']) => {
    const res = await apiClient.patch<Enquiry>(`/admin/enquiries/${id}/status`, { status });
    return res.data;
  },

  updateSettings: async (settings: ShopSettings) => {
    const res = await apiClient.put<ShopSettings>('/admin/settings', settings);
    return res.data;
  },
};
