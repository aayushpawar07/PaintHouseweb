import { describe, expect, it } from 'vitest';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { initialProducts } from '../data/productsData';
import { initialBrands, initialCategories } from '../data/brandsAndCategories';

describe('Maa Paint House storefront utilities & catalogue seed', () => {
  it('builds prefilled WhatsApp product enquiry link cleanly', () => {
    const msg = buildProductEnquiryMessage('Royale Luxury Emulsion', 'Asian Paints', '4 L');
    expect(msg).toContain('Royale Luxury Emulsion');
    expect(msg).toContain('Asian Paints');
    expect(msg).toContain('4 L');

    const url = buildWhatsAppUrl('+91 98765 43210', msg);
    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
  });

  it('contains verified branded products with unconfirmed stock default & no fabricated prices', () => {
    expect(initialProducts.length).toBeGreaterThanOrEqual(50);
    expect(initialBrands.length).toBe(10);
    expect(initialCategories.length).toBe(10);

    const asianPaints = initialProducts.filter((p) => p.brandSlug === 'asian-paints');
    expect(asianPaints.length).toBeGreaterThanOrEqual(20);

    // Ensure no fabricated prices or false authorized dealership claims by default
    for (const brand of initialBrands) {
      expect(brand.authorizedDealer).toBe(false);
    }
    for (const product of initialProducts) {
      expect(product.availabilityStatus).toBe('ENQUIRE_AVAILABILITY');
      for (const variant of product.variants) {
        expect(variant.price).toBeNull();
      }
    }
  });
});
