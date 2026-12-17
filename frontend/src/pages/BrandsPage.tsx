import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, ExternalLink, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

export const BrandsPage: React.FC = () => {
  const { brands, products } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-forest sm:text-4xl">
          Paint & Coating Brands
        </h1>
        <p className="mt-2 text-sm text-charcoal-muted sm:text-base">
          Browse paint products by manufacturer. Maa Paint House is a local retail shop in Bichhua,
          Chhindwara — contact us to confirm current local stock and shade availability.
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {brands
          .filter((b) => b.active)
          .map((brand) => {
            const count = products.filter((p) => p.brandSlug === brand.slug && p.active).length;
            return (
              <div
                key={brand.id}
                className="flex flex-col justify-between rounded-2xl border border-forest/10 bg-white p-6 shadow-card transition hover:shadow-elevated"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {brand.featured && (
                        <span className="mb-2 inline-block rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                          Featured Range
                        </span>
                      )}
                      <h2 className="font-display text-2xl font-bold text-forest">{brand.name}</h2>
                    </div>
                    {brand.authorizedDealer && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sand/35 px-2.5 py-1 text-xs font-semibold text-forest-dark">
                        <Award className="h-3.5 w-3.5" />
                        Authorized Dealer
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-sand-dark">{brand.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {brand.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-4">
                  <Link
                    to={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-white transition hover:bg-forest-dark"
                  >
                    View {count} Products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {brand.officialUrl && (
                    <a
                      href={brand.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-muted hover:text-forest"
                    >
                      Official Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export const BrandDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { brands, products } = useApp();

  const brand = brands.find((b) => b.slug === slug);
  const brandProducts = products.filter((p) => p.brandSlug === slug && p.active);

  if (!brand) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-forest">Brand not found</h1>
        <Link to="/brands" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
          <ArrowLeft className="h-4 w-4" />
          Back to all brands
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/brands"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Brands
      </Link>

      <div className="mt-4 rounded-3xl border border-forest/10 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-3xl font-bold text-forest sm:text-4xl">
                {brand.name}
              </h1>
              {brand.authorizedDealer && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sand/40 px-3 py-1 text-xs font-semibold text-forest-dark">
                  <Award className="h-3.5 w-3.5" />
                  Authorized Dealer
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-charcoal-muted sm:text-base">{brand.description}</p>
          </div>

          {brand.officialUrl && (
            <a
              href={brand.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-xs font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              Manufacturer Website
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-cream px-3.5 py-2.5 text-xs text-charcoal-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <p>
            All product names and trademarks belong to {brand.name}. Contact Maa Paint House on
            WhatsApp or phone to confirm local stock, tinting shades, and store rates.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {brandProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
