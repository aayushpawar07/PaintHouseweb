import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Brand, Category, Offer, PaintColour, Product, ShopSettings } from '../types';
import { Language, translations } from '../i18n/translations';
import {
  initialBrands,
  initialCategories,
  initialOffers,
  initialPaintColours,
  initialShopSettings,
} from '../data/brandsAndCategories';
import { initialProducts } from '../data/productsData';
import { publicApi } from '../services/api';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof translations)['en'] | (typeof translations)['hi'];
  settings: ShopSettings;
  brands: Brand[];
  categories: Category[];
  products: Product[];
  colours: PaintColour[];
  offers: Offer[];
  backendConnected: boolean;
  loading: boolean;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('mph_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [settings, setSettings] = useState<ShopSettings>(initialShopSettings);
  const [brands, setBrands] = useState<Brand[]>(initialBrands);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [colours, setColours] = useState<PaintColour[]>(initialPaintColours);
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [backendConnected, setBackendConnected] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('mph_lang', lang);
    document.documentElement.lang = lang;
  };

  const refreshData = useCallback(async () => {
    // In production static deploys without an explicit API base URL, use bundled verified data immediately
    if (import.meta.env.PROD && !import.meta.env.VITE_API_BASE_URL) {
      setBackendConnected(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [boot, prodPage] = await Promise.all([
        publicApi.getBootstrap(),
        publicApi.getProducts({ page: 0, size: 200 }),
      ]);
      if (boot.settings && typeof boot.settings === 'object' && boot.settings.shopName) {
        setSettings(boot.settings);
      }
      if (Array.isArray(boot.brands) && boot.brands.length) setBrands(boot.brands);
      if (Array.isArray(boot.categories) && boot.categories.length) setCategories(boot.categories);
      if (Array.isArray(boot.colours) && boot.colours.length) setColours(boot.colours);
      if (Array.isArray(boot.offers)) setOffers(boot.offers);
      if (Array.isArray(prodPage?.content) && prodPage.content.length) {
        setProducts(prodPage.content);
      }
      setBackendConnected(true);
    } catch {
      // Graceful fallback to verified local seed data when backend is offline
      setBackendConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        settings,
        brands,
        categories,
        products,
        colours,
        offers,
        backendConnected,
        loading,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
