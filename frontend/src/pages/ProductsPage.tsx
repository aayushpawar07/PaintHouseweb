import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { UsageArea } from '../types';

const PAGE_SIZE = 24;

export const ProductsPage: React.FC = () => {
  const { products, brands, categories, loading, t } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [brandSlug, setBrandSlug] = useState(searchParams.get('brand') || '');
  const [categorySlug, setCategorySlug] = useState(searchParams.get('category') || '');
  const [usageArea, setUsageArea] = useState<string>(searchParams.get('usage') || '');
  const [finishFilter, setFinishFilter] = useState(searchParams.get('finish') || '');
  const [sizeFilter, setSizeFilter] = useState(searchParams.get('size') || '');
  const [availabilityFilter, setAvailabilityFilter] = useState(searchParams.get('stock') || '');
  const [paintTypeFilter, setPaintTypeFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc'>('featured');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const uniqueFinishes = useMemo(
    () => Array.from(new Set(products.map((p) => p.finish).filter(Boolean))).sort(),
    [products]
  );

  const uniqueSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.variants.forEach((v) => set.add(v.sizeLabel)));
    return Array.from(set);
  }, [products]);

  const uniquePaintTypes = useMemo(
    () => Array.from(new Set(products.map((p) => p.paintType).filter(Boolean))).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const maxP = maxPrice ? Number(maxPrice) : null;

    const list = products.filter((p) => {
      if (!p.active) return false;
      if (q) {
        const hay = `${p.name} ${p.brandName} ${p.categoryName} ${p.finish} ${p.paintType} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (brandSlug && p.brandSlug !== brandSlug) return false;
      if (categorySlug && p.categorySlug !== categorySlug) return false;
      if (usageArea && p.usageArea !== (usageArea as UsageArea)) return false;
      if (finishFilter && p.finish !== finishFilter) return false;
      if (paintTypeFilter && p.paintType !== paintTypeFilter) return false;
      if (sizeFilter && !p.variants.some((v) => v.sizeLabel === sizeFilter)) return false;
      if (availabilityFilter && p.availabilityStatus !== availabilityFilter) return false;
      if (maxP != null && !Number.isNaN(maxP)) {
        const priced = p.variants.filter((v) => v.price != null);
        if (priced.length > 0 && !priced.some((v) => (v.price ?? 0) <= maxP)) return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [
    products,
    search,
    brandSlug,
    categorySlug,
    usageArea,
    finishFilter,
    paintTypeFilter,
    sizeFilter,
    availabilityFilter,
    maxPrice,
    sortBy,
  ]);

  useEffect(() => {
    setPage(1);
  }, [
    search,
    brandSlug,
    categorySlug,
    usageArea,
    finishFilter,
    paintTypeFilter,
    sizeFilter,
    availabilityFilter,
    maxPrice,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const paginatedProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearAllFilters = () => {
    setSearch('');
    setBrandSlug('');
    setCategorySlug('');
    setUsageArea('');
    setFinishFilter('');
    setPaintTypeFilter('');
    setSizeFilter('');
    setAvailabilityFilter('');
    setMaxPrice('');
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    search ||
      brandSlug ||
      categorySlug ||
      usageArea ||
      finishFilter ||
      paintTypeFilter ||
      sizeFilter ||
      availabilityFilter ||
      maxPrice
  );

  const FilterControls = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-forest flex items-center gap-2">
          <Filter className="h-4 w-4" />
          {t.catalogue.filters}
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold text-rose-700 hover:underline"
          >
            {t.catalogue.clearFilters}
          </button>
        )}
      </div>

      {/* Brand */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.brand}
        </label>
        <select
          value={brandSlug}
          onChange={(e) => setBrandSlug(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          {brands
            .filter((b) => b.active)
            .map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
        </select>
      </div>

      {/* Category */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.category}
        </label>
        <select
          value={categorySlug}
          onChange={(e) => setCategorySlug(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          {categories
            .filter((c) => c.active)
            .map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
        </select>
      </div>

      {/* Interior or Exterior usage */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.usage}
        </label>
        <select
          value={usageArea}
          onChange={(e) => setUsageArea(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          <option value="INTERIOR">Interior</option>
          <option value="EXTERIOR">Exterior</option>
          <option value="INTERIOR_EXTERIOR">Interior & Exterior</option>
          <option value="WOOD_METAL">Wood & Metal</option>
          <option value="SURFACE_PREP">Surface Preparation</option>
          <option value="TOOLS">Painting Tools & Accessories</option>
        </select>
      </div>

      {/* Paint Type */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">Paint / Product Type</label>
        <select
          value={paintTypeFilter}
          onChange={(e) => setPaintTypeFilter(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          {uniquePaintTypes.map((pt) => (
            <option key={pt} value={pt}>
              {pt}
            </option>
          ))}
        </select>
      </div>

      {/* Finish */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.finish}
        </label>
        <select
          value={finishFilter}
          onChange={(e) => setFinishFilter(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          {uniqueFinishes.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Packaging Size */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.packSize}
        </label>
        <select
          value={sizeFilter}
          onChange={(e) => setSizeFilter(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          {uniqueSizes.map((sz) => (
            <option key={sz} value={sz}>
              {sz}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          {t.catalogue.availability}
        </label>
        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        >
          <option value="">{t.catalogue.all}</option>
          <option value="IN_STOCK">{t.catalogue.inStock}</option>
          <option value="ENQUIRE_AVAILABILITY">{t.catalogue.enquireStock}</option>
          <option value="OUT_OF_STOCK">{t.catalogue.outOfStock}</option>
        </select>
      </div>

      {/* Max Price Filter (for priced items) */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-charcoal">
          Max Price (₹, if priced)
        </label>
        <input
          type="number"
          min="0"
          placeholder="e.g. 5000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs text-charcoal"
        />
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-forest sm:text-4xl">
            {t.catalogue.title}
          </h1>
          <p className="mt-1.5 text-sm text-charcoal-muted sm:text-base">{t.catalogue.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {t.catalogue.filters}
        </button>
      </div>

      {/* Search + Sort Bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-forest/10 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.catalogue.searchPlaceholder}
            aria-label={t.catalogue.searchPlaceholder}
            className="focus-ring w-full rounded-xl border border-forest/15 bg-cream py-2.5 pl-10 pr-4 text-sm text-charcoal"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-charcoal-muted">
            {filteredProducts.length} items
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'name-asc' | 'name-desc')}
            aria-label={t.catalogue.sortBy}
            className="focus-ring rounded-xl border border-forest/15 bg-cream px-3 py-2 text-xs font-semibold text-charcoal"
          >
            <option value="featured">Featured First</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } rounded-2xl border border-forest/10 bg-white p-5 shadow-card lg:col-span-3 lg:block lg:self-start`}
        >
          <div className="mb-3 flex justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="text-charcoal-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {FilterControls}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-96 animate-pulse rounded-2xl border border-forest/10 bg-white p-4"
                >
                  <div className="h-44 rounded-xl bg-cream-dark" />
                  <div className="mt-4 h-4 w-2/3 rounded bg-cream-dark" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-cream-dark" />
                  <div className="mt-6 h-10 rounded-xl bg-cream-dark" />
                </div>
              ))}
            </div>
          ) : paginatedProducts.length === 0 ? (
            <div className="rounded-3xl border border-forest/10 bg-white p-12 text-center shadow-card">
              <p className="font-display text-xl font-semibold text-forest">
                {t.catalogue.noResults}
              </p>
              <p className="mt-2 text-sm text-charcoal-muted">{t.catalogue.resetPrompt}</p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-xl bg-forest px-5 py-2.5 text-xs font-semibold text-white hover:bg-forest-dark"
              >
                {t.catalogue.clearFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-xl border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="px-3 text-xs font-semibold text-charcoal">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-xl border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
