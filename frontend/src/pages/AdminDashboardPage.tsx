import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Boxes,
  CheckCircle2,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageCircle,
  Package,
  Plus,
  Settings as SettingsIcon,
  Star,
  Tag,
  Upload,
} from 'lucide-react';
import axios from 'axios';
import { adminApi, DashboardMetrics, publicApi } from '../services/api';
import { useApp } from '../context/AppContext';
import {
  AvailabilityStatus,
  Brand,
  Category,
  Enquiry,
  Offer,
  Product,
  ShopSettings,
  UsageArea,
} from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';

type AdminTab =
  | 'overview'
  | 'products'
  | 'inventory'
  | 'categories'
  | 'brands'
  | 'offers'
  | 'enquiries'
  | 'settings';

const emptyProductForm = (brands: Brand[], categories: Category[]): Partial<Product> => ({
  name: '',
  slug: '',
  brandId: brands[0]?.id || 1,
  categoryId: categories[0]?.id || 1,
  paintType: 'Interior Emulsion',
  usageArea: 'INTERIOR',
  finish: 'Soft Sheen',
  shortDescription: '',
  detailedDescription: '',
  surfaceSuitability: 'Interior plastered walls and putty-finished surfaces.',
  coverage: '120–140 sq.ft / litre for 2 coats',
  applicationInstructions: 'Apply 1 coat primer and 2 topcoats.',
  officialReferenceUrl: '',
  featured: false,
  active: true,
  availabilityStatus: 'ENQUIRE_AVAILABILITY',
  variants: [
    { id: 0, sizeLabel: '1 L', unit: 'Litre', price: null, stockQuantity: 0, availabilityStatus: 'ENQUIRE_AVAILABILITY' },
    { id: 0, sizeLabel: '4 L', unit: 'Litre', price: null, stockQuantity: 0, availabilityStatus: 'ENQUIRE_AVAILABILITY' },
  ],
});

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { refreshData } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [shopSettings, setShopSettings] = useState<ShopSettings | null>(null);

  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingBrand, setEditingBrand] = useState<Partial<Brand> | null>(null);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [editingOffer, setEditingOffer] = useState<Partial<Offer> | null>(null);

  const loadAdminData = useCallback(async () => {
    try {
      const [m, p, b, c, o, e, boot] = await Promise.all([
        adminApi.getDashboard(),
        adminApi.getProducts(),
        adminApi.getBrands(),
        adminApi.getCategories(),
        adminApi.getOffers(),
        adminApi.getEnquiries(),
        publicApi.getSettings(),
      ]);
      setMetrics(m);
      setProducts(p);
      setBrands(b);
      setCategories(c);
      setOffers(o);
      setEnquiries(e);
      setShopSettings(boot);
    } catch (err) {
      const status = axios.isAxiosError(err) ? err.response?.status : undefined;
      if (status === 401 || status === 403) {
        localStorage.removeItem('mph_admin_token');
        navigate('/admin');
      } else {
        setErrorMessage('Unable to load dashboard data from backend. Please retry in a few seconds.');
      }
    }
  }, [navigate]);

  useEffect(() => {
    if (!localStorage.getItem('mph_admin_token')) {
      navigate('/admin');
      return;
    }
    loadAdminData();
  }, [loadAdminData, navigate]);

  const notify = (msg: string) => {
    setErrorMessage('');
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleLogout = () => {
    localStorage.removeItem('mph_admin_token');
    localStorage.removeItem('mph_admin_user');
    navigate('/admin');
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      if (editingProduct.id) {
        await adminApi.updateProduct(editingProduct.id, editingProduct);
        notify('Product updated successfully.');
      } else {
        await adminApi.createProduct(editingProduct);
        notify('Product created successfully.');
      }
      setEditingProduct(null);
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Failed to save product. Check required fields and duplicate slug.');
    }
  };

  const handleImageUpload = async (productId: number, file: File) => {
    try {
      await adminApi.uploadProductImage(productId, file, true);
      notify('Product photograph uploaded.');
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Image upload failed (allow JPG/PNG/WEBP under 5MB).');
    }
  };

  const handleQuickToggleProduct = async (
    product: Product,
    patch: Partial<Product>
  ) => {
    try {
      await adminApi.updateProduct(product.id, { ...product, ...patch });
      notify(`Updated ${product.name}.`);
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Could not update product.');
    }
  };

  const handleSaveBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBrand) return;
    try {
      await adminApi.saveBrand(editingBrand);
      setEditingBrand(null);
      notify('Brand saved.');
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Failed to save brand.');
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    try {
      await adminApi.saveCategory(editingCategory);
      setEditingCategory(null);
      notify('Category saved.');
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Failed to save category.');
    }
  };

  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer) return;
    try {
      await adminApi.saveOffer(editingOffer);
      setEditingOffer(null);
      notify('Offer saved.');
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Failed to save offer.');
    }
  };

  const handleUpdateEnquiryStatus = async (id: number, status: Enquiry['status']) => {
    try {
      await adminApi.updateEnquiryStatus(id, status);
      notify('Enquiry status updated.');
      await loadAdminData();
    } catch {
      setErrorMessage('Could not update enquiry status.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopSettings) return;
    try {
      await adminApi.updateSettings(shopSettings);
      notify('Store settings updated.');
      await Promise.all([loadAdminData(), refreshData()]);
    } catch {
      setErrorMessage('Failed to update shop settings.');
    }
  };

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ElementType }> = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'brands', label: 'Brands', icon: Award },
    { id: 'offers', label: 'Offers', icon: Tag },
    { id: 'enquiries', label: 'Enquiries', icon: Mail },
    { id: 'settings', label: 'Business Settings', icon: SettingsIcon },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/10 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest sm:text-3xl">
            Maa Paint House — Owner Dashboard
          </h1>
          <p className="text-xs text-charcoal-muted">
            Manage catalogue, stock availability, authorized brand badges, offers, and enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest hover:bg-cream"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                tab === item.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'border border-forest/10 bg-white text-charcoal hover:bg-cream'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {statusMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900">
          {errorMessage}
        </div>
      )}

      {/* OVERVIEW */}
      {tab === 'overview' && metrics && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Products', value: metrics.totalProducts },
              { label: 'Total Categories', value: metrics.totalCategories },
              { label: 'Total Brands', value: metrics.totalBrands },
              { label: 'In-Stock Products', value: metrics.availableProducts },
              { label: 'Enquire Availability', value: metrics.enquireAvailabilityProducts },
              { label: 'Out-of-Stock Products', value: metrics.outOfStockProducts },
              { label: 'Total Enquiries', value: metrics.totalEnquiries },
              { label: 'New Enquiries', value: metrics.newEnquiries },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-forest/10 bg-white p-5 shadow-card"
              >
                <p className="text-xs font-semibold text-charcoal-muted">{card.label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-forest">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-forest">Recent Enquiries</h2>
            {metrics.recentEnquiries.length === 0 ? (
              <p className="mt-3 text-sm text-charcoal-muted">No customer enquiries yet.</p>
            ) : (
              <div className="mt-4 divide-y divide-forest/10">
                {metrics.recentEnquiries.map((enq) => (
                  <div key={enq.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <div>
                      <p className="font-semibold text-charcoal">
                        {enq.customerName} ({enq.phone})
                      </p>
                      <p className="text-xs text-charcoal-muted">{enq.message}</p>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-forest">
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRODUCTS */}
      {tab === 'products' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-forest">
              Product Catalogue ({products.length})
            </h2>
            <button
              type="button"
              onClick={() => setEditingProduct(emptyProductForm(brands, categories))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" />
              Add Branded Product
            </button>
          </div>

          {editingProduct && (
            <form
              onSubmit={handleSaveProduct}
              className="space-y-4 rounded-2xl border border-forest/20 bg-white p-6 shadow-elevated"
            >
              <h3 className="font-display text-lg font-bold text-forest">
                {editingProduct.id ? `Edit: ${editingProduct.name}` : 'New Product'}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Product Name *</label>
                  <input
                    required
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">URL Slug *</label>
                  <input
                    required
                    value={editingProduct.slug || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, slug: e.target.value })}
                    placeholder="asian-paints-royale-luxury"
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Brand *</label>
                  <select
                    value={editingProduct.brandId || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, brandId: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Category *</label>
                  <select
                    value={editingProduct.categoryId || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, categoryId: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Paint Type</label>
                  <input
                    value={editingProduct.paintType || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, paintType: e.target.value })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Usage Area</label>
                  <select
                    value={editingProduct.usageArea || 'INTERIOR'}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        usageArea: e.target.value as UsageArea,
                      })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  >
                    <option value="INTERIOR">INTERIOR</option>
                    <option value="EXTERIOR">EXTERIOR</option>
                    <option value="INTERIOR_EXTERIOR">INTERIOR_EXTERIOR</option>
                    <option value="WOOD_METAL">WOOD_METAL</option>
                    <option value="SURFACE_PREP">SURFACE_PREP</option>
                    <option value="TOOLS">TOOLS</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Finish</label>
                  <input
                    value={editingProduct.finish || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, finish: e.target.value })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Coverage</label>
                  <input
                    value={editingProduct.coverage || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, coverage: e.target.value })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Availability</label>
                  <select
                    value={editingProduct.availabilityStatus || 'ENQUIRE_AVAILABILITY'}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        availabilityStatus: e.target.value as AvailabilityStatus,
                      })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  >
                    <option value="IN_STOCK">IN_STOCK</option>
                    <option value="ENQUIRE_AVAILABILITY">ENQUIRE_AVAILABILITY</option>
                    <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Short Description</label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescription || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, shortDescription: e.target.value })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Official Reference URL</label>
                  <input
                    value={editingProduct.officialReferenceUrl || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, officialReferenceUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Variants Editor */}
              <div className="rounded-xl border border-forest/10 bg-cream/60 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-forest">Packaging Sizes, Prices & Stock</p>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        variants: [
                          ...(editingProduct.variants || []),
                          {
                            id: 0,
                            sizeLabel: '10 L',
                            unit: 'Litre',
                            price: null,
                            stockQuantity: 0,
                            availabilityStatus: 'ENQUIRE_AVAILABILITY',
                          },
                        ],
                      })
                    }
                    className="text-xs font-semibold text-forest hover:underline"
                  >
                    + Add Size Variant
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {(editingProduct.variants || []).map((v, idx) => (
                    <div key={idx} className="grid grid-cols-4 gap-2">
                      <input
                        placeholder="Size (e.g. 4 L)"
                        value={v.sizeLabel}
                        onChange={(e) => {
                          const next = [...(editingProduct.variants || [])];
                          next[idx] = { ...v, sizeLabel: e.target.value };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        placeholder="Unit (Litre/kg)"
                        value={v.unit}
                        onChange={(e) => {
                          const next = [...(editingProduct.variants || [])];
                          next[idx] = { ...v, unit: e.target.value };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="number"
                        placeholder="Price ₹ (optional)"
                        value={v.price ?? ''}
                        onChange={(e) => {
                          const next = [...(editingProduct.variants || [])];
                          next[idx] = {
                            ...v,
                            price: e.target.value ? Number(e.target.value) : null,
                          };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="number"
                        placeholder="Stock qty"
                        value={v.stockQuantity}
                        onChange={(e) => {
                          const next = [...(editingProduct.variants || [])];
                          next[idx] = { ...v, stockQuantity: Number(e.target.value) || 0 };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProduct.featured)}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, featured: e.target.checked })
                    }
                  />
                  Featured on Homepage
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingProduct.active !== false}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, active: e.target.checked })
                    }
                  />
                  Active on Storefront
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold text-white"
                >
                  Save Product
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-xl border border-forest/20 px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto rounded-2xl border border-forest/10 bg-white shadow-card">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream text-charcoal-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Brand</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Availability</th>
                  <th className="px-4 py-3 font-semibold">Photo</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-cream/40">
                    <td className="px-4 py-3 font-semibold text-charcoal">
                      {p.name}
                      {!p.active && (
                        <span className="ml-2 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] text-rose-800">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">{p.brandName}</td>
                    <td className="px-4 py-3">{p.categoryName}</td>
                    <td className="px-4 py-3">
                      <select
                        value={p.availabilityStatus}
                        onChange={(e) =>
                          handleQuickToggleProduct(p, {
                            availabilityStatus: e.target.value as AvailabilityStatus,
                          })
                        }
                        className="rounded-lg border border-forest/15 bg-cream px-2 py-1 text-xs"
                      >
                        <option value="IN_STOCK">IN_STOCK</option>
                        <option value="ENQUIRE_AVAILABILITY">ENQUIRE_AVAILABILITY</option>
                        <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-forest/20 px-2.5 py-1 text-[11px] font-semibold text-forest hover:bg-cream">
                        <Upload className="h-3 w-3" />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleImageUpload(p.id, f);
                          }}
                        />
                      </label>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuickToggleProduct(p, { featured: !p.featured })}
                          title="Toggle featured"
                          className={`rounded p-1 ${
                            p.featured ? 'text-sand-dark' : 'text-charcoal-muted'
                          }`}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(p)}
                          className="font-semibold text-forest hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickToggleProduct(p, { active: !p.active })}
                          className="text-charcoal-muted hover:text-rose-700"
                        >
                          {p.active ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INVENTORY */}
      {tab === 'inventory' && (
        <div className="mt-6 rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-bold text-forest">
            Packaging Variants & Stock Matrix
          </h2>
          <p className="mt-1 text-xs text-charcoal-muted">
            Click &quot;Edit&quot; on any product in the Products tab to adjust exact variant prices
            and quantities, or toggle store-level stock status here.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream text-charcoal-muted">
                <tr>
                  <th className="px-3 py-2.5">Product</th>
                  <th className="px-3 py-2.5">Brand</th>
                  <th className="px-3 py-2.5">Pack Sizes & Stock</th>
                  <th className="px-3 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-3 py-2.5 font-semibold">{p.name}</td>
                    <td className="px-3 py-2.5">{p.brandName}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {p.variants.map((v) => (
                          <span key={v.id} className="rounded bg-cream px-2 py-0.5 text-[11px]">
                            {v.sizeLabel}: {v.price != null ? `₹${v.price}` : 'Contact'} (Qty{' '}
                            {v.stockQuantity})
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-semibold text-forest">{p.availabilityStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORIES */}
      {tab === 'categories' && (
        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <h2 className="font-display text-xl font-bold text-forest">Categories</h2>
            <button
              type="button"
              onClick={() =>
                setEditingCategory({
                  name: '',
                  nameHi: '',
                  slug: '',
                  description: '',
                  imageUrl: '/images/hero-living-room.jpg',
                  displayOrder: categories.length + 1,
                  active: true,
                })
              }
              className="inline-flex items-center gap-1 rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Add Category
            </button>
          </div>

          {editingCategory && (
            <form
              onSubmit={handleSaveCategory}
              className="grid gap-3 rounded-2xl border border-forest/20 bg-white p-5 sm:grid-cols-2"
            >
              <input
                required
                placeholder="Category Name"
                value={editingCategory.name || ''}
                onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Hindi Name"
                value={editingCategory.nameHi || ''}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, nameHi: e.target.value })
                }
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Slug"
                value={editingCategory.slug || ''}
                onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                placeholder="Image URL"
                value={editingCategory.imageUrl || ''}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, imageUrl: e.target.value })
                }
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Description"
                value={editingCategory.description || ''}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, description: e.target.value })
                }
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm sm:col-span-2"
              />
              <div className="flex gap-2">
                <button type="submit" className="rounded-xl bg-forest px-4 py-2 text-xs text-white">
                  Save Category
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="rounded-xl border px-4 py-2 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div key={cat.id} className="rounded-2xl border border-forest/10 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-forest">{cat.name}</h3>
                  <button
                    type="button"
                    onClick={() => setEditingCategory(cat)}
                    className="text-xs font-semibold text-forest hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="mt-1 text-xs text-charcoal-muted">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BRANDS */}
      {tab === 'brands' && (
        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <h2 className="font-display text-xl font-bold text-forest">
              Dealership & Catalogue Brands
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingBrand({
                  name: '',
                  slug: '',
                  tagline: '',
                  description: '',
                  officialUrl: '',
                  featured: false,
                  authorizedDealer: false,
                  active: true,
                })
              }
              className="inline-flex items-center gap-1 rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Add Brand
            </button>
          </div>

          {editingBrand && (
            <form
              onSubmit={handleSaveBrand}
              className="grid gap-3 rounded-2xl border border-forest/20 bg-white p-5 sm:grid-cols-2"
            >
              <input
                required
                placeholder="Brand Name"
                value={editingBrand.name || ''}
                onChange={(e) => setEditingBrand({ ...editingBrand, name: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Slug"
                value={editingBrand.slug || ''}
                onChange={(e) => setEditingBrand({ ...editingBrand, slug: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                placeholder="Tagline"
                value={editingBrand.tagline || ''}
                onChange={(e) => setEditingBrand({ ...editingBrand, tagline: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                placeholder="Official Website URL"
                value={editingBrand.officialUrl || ''}
                onChange={(e) => setEditingBrand({ ...editingBrand, officialUrl: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Description"
                value={editingBrand.description || ''}
                onChange={(e) => setEditingBrand({ ...editingBrand, description: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm sm:col-span-2"
              />
              <div className="flex flex-wrap gap-4 sm:col-span-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(editingBrand.authorizedDealer)}
                    onChange={(e) =>
                      setEditingBrand({ ...editingBrand, authorizedDealer: e.target.checked })
                    }
                  />
                  Confirmed Authorized Dealership Badge
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(editingBrand.featured)}
                    onChange={(e) =>
                      setEditingBrand({ ...editingBrand, featured: e.target.checked })
                    }
                  />
                  Featured Brand
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingBrand.active !== false}
                    onChange={(e) => setEditingBrand({ ...editingBrand, active: e.target.checked })}
                  />
                  Active
                </label>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="rounded-xl bg-forest px-4 py-2 text-xs text-white">
                  Save Brand
                </button>
                <button
                  type="button"
                  onClick={() => setEditingBrand(null)}
                  className="rounded-xl border px-4 py-2 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <div key={brand.id} className="rounded-2xl border border-forest/10 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-forest">{brand.name}</h3>
                  <button
                    type="button"
                    onClick={() => setEditingBrand(brand)}
                    className="text-xs font-semibold text-forest hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="mt-1 text-xs text-charcoal-muted">{brand.tagline}</p>
                <p className="mt-2 text-[11px] font-semibold text-sand-dark">
                  {brand.authorizedDealer ? 'Authorized Dealership Confirmed' : 'Sample Catalogue Brand'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OFFERS */}
      {tab === 'offers' && (
        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <h2 className="font-display text-xl font-bold text-forest">Promotional Offers</h2>
            <button
              type="button"
              onClick={() =>
                setEditingOffer({
                  title: '',
                  subtitle: '',
                  discountText: '',
                  startDate: '2026-01-01',
                  expiryDate: '2027-12-31',
                  active: true,
                })
              }
              className="inline-flex items-center gap-1 rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Add Offer
            </button>
          </div>

          {editingOffer && (
            <form
              onSubmit={handleSaveOffer}
              className="grid gap-3 rounded-2xl border border-forest/20 bg-white p-5 sm:grid-cols-2"
            >
              <input
                required
                placeholder="Offer Title"
                value={editingOffer.title || ''}
                onChange={(e) => setEditingOffer({ ...editingOffer, title: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Badge / Discount Label"
                value={editingOffer.discountText || ''}
                onChange={(e) =>
                  setEditingOffer({ ...editingOffer, discountText: e.target.value })
                }
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                type="date"
                value={editingOffer.startDate || ''}
                onChange={(e) => setEditingOffer({ ...editingOffer, startDate: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <input
                type="date"
                value={editingOffer.expiryDate || ''}
                onChange={(e) => setEditingOffer({ ...editingOffer, expiryDate: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Description"
                value={editingOffer.subtitle || ''}
                onChange={(e) => setEditingOffer({ ...editingOffer, subtitle: e.target.value })}
                className="rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm sm:col-span-2"
              />
              <div className="flex gap-2">
                <button type="submit" className="rounded-xl bg-forest px-4 py-2 text-xs text-white">
                  Save Offer
                </button>
                <button
                  type="button"
                  onClick={() => setEditingOffer(null)}
                  className="rounded-xl border px-4 py-2 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {offers.map((offer) => (
              <div key={offer.id} className="rounded-2xl border border-forest/10 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold text-sand">
                    {offer.discountText}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingOffer(offer)}
                    className="text-xs font-semibold text-forest hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <h3 className="mt-2 font-display font-bold text-forest">{offer.title}</h3>
                <p className="mt-1 text-xs text-charcoal-muted">{offer.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ENQUIRIES */}
      {tab === 'enquiries' && (
        <div className="mt-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-forest">
            Customer Enquiries ({enquiries.length})
          </h2>
          {enquiries.length === 0 ? (
            <div className="rounded-2xl border border-forest/10 bg-white p-8 text-center text-sm text-charcoal-muted">
              No enquiries submitted yet.
            </div>
          ) : (
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-forest/10 bg-white p-5 shadow-card"
                >
                  <div className="max-w-2xl">
                    <p className="font-display text-base font-bold text-forest">
                      {enq.customerName} — {enq.phone}
                    </p>
                    {enq.productName && (
                      <p className="text-xs font-semibold text-sand-dark">
                        Product: {enq.productName}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-charcoal">{enq.message}</p>
                    <p className="mt-1 text-[11px] text-charcoal-muted">
                      Submitted: {new Date(enq.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        handleUpdateEnquiryStatus(enq.id, e.target.value as Enquiry['status'])
                      }
                      className="rounded-xl border border-forest/20 bg-cream px-3 py-2 text-xs font-semibold"
                    >
                      <option value="NEW">NEW</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="QUOTED">QUOTED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                    <a
                      href={buildWhatsAppUrl(
                        enq.phone,
                        `Hello ${enq.customerName}, regarding your enquiry at Maa Paint House:`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-forest px-3 py-2 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-sand" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* BUSINESS SETTINGS */}
      {tab === 'settings' && shopSettings && (
        <form
          onSubmit={handleSaveSettings}
          className="mt-6 grid gap-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-card sm:grid-cols-2"
        >
          <h2 className="font-display text-xl font-bold text-forest sm:col-span-2">
            Store Contact & Location Settings
          </h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Shop Name</label>
            <input
              value={shopSettings.shopName}
              onChange={(e) => setShopSettings({ ...shopSettings, shopName: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Owner / Proprietor Name</label>
            <input
              value={shopSettings.ownerName || ''}
              onChange={(e) => setShopSettings({ ...shopSettings, ownerName: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Tagline</label>
            <input
              value={shopSettings.tagline}
              onChange={(e) => setShopSettings({ ...shopSettings, tagline: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Phone Number</label>
            <input
              value={shopSettings.phoneNumber}
              onChange={(e) => setShopSettings({ ...shopSettings, phoneNumber: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">
              WhatsApp Number (with country code, e.g. 9198XXXXXXXX)
            </label>
            <input
              value={shopSettings.whatsappNumber}
              onChange={(e) =>
                setShopSettings({ ...shopSettings, whatsappNumber: e.target.value })
              }
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold">Store Address</label>
            <input
              value={shopSettings.address}
              onChange={(e) => setShopSettings({ ...shopSettings, address: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Opening Hours</label>
            <input
              value={shopSettings.openingHours}
              onChange={(e) => setShopSettings({ ...shopSettings, openingHours: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Google Maps Directions URL</label>
            <input
              value={shopSettings.googleMapsDirectionsUrl}
              onChange={(e) =>
                setShopSettings({ ...shopSettings, googleMapsDirectionsUrl: e.target.value })
              }
              className="w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-forest-dark"
            >
              Save Business Settings
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
