import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Layers,
  MessageCircle,
  Paintbrush,
  Phone,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductArtwork } from '../components/ProductArtwork';
import { ProductCard } from '../components/ProductCard';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, brands, settings, t } = useApp();

  const product = products.find((p) => p.slug === slug);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-forest">Product not found</h1>
        <Link
          to="/products"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const brand = brands.find((b) => b.slug === product.brandSlug);
  const selectedVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.active &&
        (p.categorySlug === product.categorySlug || p.brandSlug === product.brandSlug)
    )
    .slice(0, 4);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildProductEnquiryMessage(product.name, product.brandName, selectedVariant?.sizeLabel)
  );

  const isInStock = product.availabilityStatus === 'IN_STOCK';
  const isOut = product.availabilityStatus === 'OUT_OF_STOCK';

  const activeImg = product.images?.[activeImageIdx];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-charcoal-muted" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-forest">
          Products
        </Link>
        <span>/</span>
        <Link to={`/brands/${product.brandSlug}`} className="hover:text-forest">
          {product.brandName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-forest">{product.name}</span>
      </nav>

      <div className="grid gap-10 rounded-3xl border border-forest/10 bg-white p-6 shadow-card lg:grid-cols-12 lg:p-10">
        {/* Left: Product Image Gallery */}
        <div className="lg:col-span-5">
          <div className="h-80 overflow-hidden rounded-2xl border border-forest/10 bg-cream sm:h-96">
            {activeImg?.imageUrl ? (
              <img
                src={activeImg.imageUrl}
                alt={activeImg.altText || product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProductArtwork product={product} />
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 ${
                    idx === activeImageIdx ? 'border-forest' : 'border-transparent'
                  }`}
                >
                  <img src={img.imageUrl} alt={img.altText} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Specs */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/brands/${product.brandSlug}`}
              className="rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest"
            >
              {product.brandName}
            </Link>
            <Link
              to={`/category/${product.categorySlug}`}
              className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-charcoal"
            >
              {product.categoryName}
            </Link>
            {brand?.authorizedDealer && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sand/40 px-3 py-1 text-xs font-semibold text-forest-dark">
                <Award className="h-3.5 w-3.5" />
                Authorized Dealer
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold text-forest sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-charcoal-muted">{product.detailedDescription}</p>

          {/* Price & Availability Box */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-forest/10 bg-cream p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                Store Price
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-forest">
                {selectedVariant?.price != null
                  ? `₹${selectedVariant.price.toLocaleString('en-IN')}`
                  : t.catalogue.contactForPrice}
              </p>
              <p className="text-[11px] text-charcoal-muted">{settings.priceDisplayNote}</p>
            </div>

            <div>
              {isInStock ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  {t.catalogue.inStock}
                </span>
              ) : isOut ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1.5 text-xs font-semibold text-rose-800">
                  <XCircle className="h-4 w-4" />
                  {t.catalogue.outOfStock}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-semibold text-amber-800">
                  <HelpCircle className="h-4 w-4" />
                  {t.catalogue.enquireStock}
                </span>
              )}
            </div>
          </div>

          {/* Packaging Sizes Selector */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Available Packaging Sizes
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`focus-ring rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    selectedVariantIdx === idx
                      ? 'border-forest bg-forest text-white shadow-sm'
                      : 'border-forest/20 bg-white text-charcoal hover:bg-cream'
                  }`}
                >
                  {variant.sizeLabel}
                  {variant.price != null ? ` — ₹${variant.price}` : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:flex-none"
            >
              <MessageCircle className="h-4 w-4" />
              {isInStock ? t.catalogue.enquireWhatsapp : t.catalogue.enquireAvailability}
            </a>

            <a
              href={`tel:${(settings?.phoneNumber || '+917723935247').replace(/[^+\d]/g, '')}`}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-cream px-5 py-3.5 text-sm font-semibold text-forest transition hover:bg-forest/5"
            >
              <Phone className="h-4 w-4" />
              Call for Rate
            </a>

            {product.officialReferenceUrl && (
              <a
                href={product.officialReferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-forest/15 px-4 py-3.5 text-xs font-semibold text-charcoal-muted transition hover:text-forest"
              >
                {t.common.officialSpec}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Technical Specifications */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                <Sparkles className="h-4 w-4 text-sand-dark" />
                Paint Finish & Type
              </div>
              <p className="mt-1.5 text-sm font-semibold text-charcoal">
                {product.finish} • {product.paintType}
              </p>
            </div>

            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                <Layers className="h-4 w-4 text-sand-dark" />
                Approximate Coverage
              </div>
              <p className="mt-1.5 text-sm font-semibold text-charcoal">{product.coverage}</p>
            </div>

            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                <Paintbrush className="h-4 w-4 text-sand-dark" />
                Surface Suitability
              </div>
              <p className="mt-1.5 text-sm text-charcoal">{product.surfaceSuitability}</p>
            </div>

            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                <ShieldAlert className="h-4 w-4 text-sand-dark" />
                Application Instructions
              </div>
              <p className="mt-1.5 text-sm text-charcoal">{product.applicationInstructions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
            Related Products
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
