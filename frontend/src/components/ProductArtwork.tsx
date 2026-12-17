import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCT_IMAGE_MAP } from '../data/productImageMap';

const BRAND_ACCENTS: Record<string, { primary: string; accent: string; badge: string }> = {
  'asian-paints': { primary: '#431A80', accent: '#FCAF17', badge: 'AP' },
  'berger-paints': { primary: '#0E4C92', accent: '#E03C31', badge: 'BP' },
  'kansai-nerolac': { primary: '#1E3A8A', accent: '#F59E0B', badge: 'KN' },
  dulux: { primary: '#003876', accent: '#D4AF37', badge: 'DX' },
  'indigo-paints': { primary: '#312E81', accent: '#EC4899', badge: 'IN' },
  'jsw-paints': { primary: '#0F4C5C', accent: '#FCAF17', badge: 'JSW' },
  'birla-white': { primary: '#1E5128', accent: '#D8A24A', badge: 'BW' },
  'jk-wallmaxx': { primary: '#991B1B', accent: '#FBBF24', badge: 'JK' },
  'dr-fixit': { primary: '#0369A1', accent: '#FACC15', badge: 'DF' },
  'painting-tools-store': { primary: '#431A80', accent: '#FCAF17', badge: 'MPH' },
};

interface ProductArtworkProps {
  product: Product;
  className?: string;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({ product, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const primaryImage =
    product.images?.find((img) => img.primaryImage) || product.images?.[0];
  const resolvedUrl = primaryImage?.imageUrl || PRODUCT_IMAGE_MAP[product.slug];

  if (resolvedUrl && !imgFailed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-white p-3">
        <img
          src={resolvedUrl}
          alt={primaryImage?.altText || `${product.brandName} ${product.name}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`max-h-full max-w-full object-contain ${className}`}
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-cream/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted ring-1 ring-forest/10">
          {product.brandName}
        </span>
      </div>
    );
  }

  const palette = BRAND_ACCENTS[product.brandSlug] || {
    primary: '#431A80',
    accent: '#FCAF17',
    badge: 'MPH',
  };

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-white to-cream-dark p-4 ${className}`}
    >
      <svg viewBox="0 0 150 160" className="h-32 w-32 drop-shadow-md" aria-hidden="true">
        <path d="M34 42C34 22 116 22 116 42" fill="none" stroke="#64748B" strokeWidth="3" />
        <rect x="28" y="34" width="94" height="12" rx="4" fill={palette.accent} stroke={palette.primary} strokeWidth="2.5" />
        <path
          d="M32 46H118L111 134C110.5 139 106 142 101 142H49C44 142 39.5 139 39 134L32 46Z"
          fill="#FFFFFF"
          stroke={palette.primary}
          strokeWidth="3"
        />
        <path d="M35 66H115L113 114H37L35 66Z" fill={palette.primary} />
        <text x="75" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">
          {palette.badge}
        </text>
      </svg>
      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted shadow-sm ring-1 ring-black/5">
        {product.brandName}
      </span>
    </div>
  );
};
