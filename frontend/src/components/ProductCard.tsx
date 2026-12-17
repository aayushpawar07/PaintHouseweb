import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle, MessageCircle, XCircle } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { settings, t, brands } = useApp();
  const brand = brands.find((b) => b.slug === product.brandSlug);

  const pricedVariant = product.variants.find((v) => v.price != null && v.price > 0);
  const priceText = pricedVariant
    ? `₹${pricedVariant.price?.toLocaleString('en-IN')} (${pricedVariant.sizeLabel})`
    : t.catalogue.contactForPrice;

  const isInStock = product.availabilityStatus === 'IN_STOCK';
  const isOut = product.availabilityStatus === 'OUT_OF_STOCK';

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildProductEnquiryMessage(product.name, product.brandName)
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <Link
        to={`/products/${product.slug}`}
        className="relative block h-52 overflow-hidden border-b border-forest/10 bg-white"
      >
        <ProductArtwork
          product={product}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.featured && (
            <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
              Popular
            </span>
          )}
          {brand?.authorizedDealer && (
            <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-bold text-charcoal shadow-sm">
              Authorized Dealer
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <Link
            to={`/brands/${product.brandSlug}`}
            className="text-xs font-bold uppercase tracking-wider text-forest hover:underline"
          >
            {product.brandName}
          </Link>
          <span className="rounded bg-forest-muted px-2 py-0.5 text-[11px] font-medium text-forest">
            {product.finish}
          </span>
        </div>

        <Link to={`/products/${product.slug}`} className="focus-ring rounded">
          <h3 className="font-display text-lg font-semibold leading-snug text-charcoal transition-colors group-hover:text-forest">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs font-medium text-charcoal-muted">{product.categoryName}</p>
        <p className="mt-2 line-clamp-2 text-sm text-charcoal-muted">{product.shortDescription}</p>

        {/* Packaging Sizes */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.variants.slice(0, 4).map((variant) => (
            <span
              key={variant.id}
              className="rounded-md bg-cream px-2 py-0.5 text-xs font-medium text-charcoal ring-1 ring-forest/10"
            >
              {variant.sizeLabel}
            </span>
          ))}
        </div>

        {/* Availability + Price */}
        <div className="mt-4 border-t border-forest/10 pt-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-forest">{priceText}</span>
            {isInStock ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.catalogue.inStock}
              </span>
            ) : isOut ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700">
                <XCircle className="h-3.5 w-3.5" />
                {t.catalogue.outOfStock}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-coral">
                <HelpCircle className="h-3.5 w-3.5" />
                Confirm Stock
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-forest/20 bg-cream px-3 py-2 text-xs font-semibold text-forest transition hover:bg-forest hover:text-white"
          >
            {t.catalogue.viewDetails}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
};
