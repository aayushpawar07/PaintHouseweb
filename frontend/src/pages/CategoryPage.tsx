import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { categories, products, language } = useApp();

  const category = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.categorySlug === slug && p.active);

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-forest">Category not found</h1>
        <Link to="/products" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
          <ArrowLeft className="h-4 w-4" />
          Browse full catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Products
      </Link>

      <div className="mt-4 overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-card">
        <div className="grid items-center md:grid-cols-12">
          <div className="p-6 sm:p-8 md:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-sand-dark">
              Category Catalogue
            </span>
            <h1 className="mt-1 font-display text-3xl font-bold text-forest sm:text-4xl">
              {language === 'hi' ? category.nameHi : category.name}
            </h1>
            <p className="mt-2 text-sm text-charcoal-muted sm:text-base">{category.description}</p>
            <p className="mt-3 text-xs font-semibold text-forest">
              Showing {categoryProducts.length} products
            </p>
          </div>
          <div className="h-48 md:col-span-5 md:h-56">
            <img
              src={category.imageUrl}
              alt={category.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
