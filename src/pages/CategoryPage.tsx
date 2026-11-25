import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CATEGORIES_DATA } from "../data/categories";
import { PRODUCTS_DATA } from "../data/products";
import { ProductCard } from "../components/common/ProductCard";
import { QuickViewModal } from "../components/common/QuickViewModal";
import { Product } from "../types";
import { ShieldCheck, ChevronRight, ArrowLeft } from "lucide-react";

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const category = CATEGORIES_DATA.find((c) => c.slug === slug);
  const products = PRODUCTS_DATA.filter(
    (p) => p.categorySlug === slug || (category && p.category === category.name)
  );

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-[#6B1724]">Category Not Found</h2>
        <p className="text-sm text-[#2A221E]/70 mt-2">The requested category could not be located.</p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#6B1724] text-white px-6 py-2.5 rounded text-xs uppercase font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-20">
      {/* Category Hero Banner */}
      <div className="relative bg-[#1A1412] text-[#FAF7F2] py-16 sm:py-24 overflow-hidden border-b border-[#C5A059]">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover object-center absolute inset-0 filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1412]/95 via-[#1A1412]/75 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-[#C5A059] uppercase tracking-wider font-medium">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#FAF7F2]/60" />
            <Link to="/shop" className="hover:underline">Catalogue</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#FAF7F2]/60" />
            <span className="text-[#FAF7F2]">{category.name}</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#6B1724] border border-[#C5A059] rounded text-[11px] font-semibold text-[#FAF7F2] tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Silk Mark Certified Weaves</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF7F2]">
            {category.name}
          </h1>

          <p className="text-base text-[#C5A059] font-serif italic">
            "{category.subtitle}"
          </p>

          <p className="text-sm text-[#FAF7F2]/85 max-w-2xl font-light leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center justify-between pb-6 border-b border-[#C5A059]/20 mb-8">
          <p className="text-xs font-semibold text-[#6B1724] uppercase tracking-wider">
            Showing {products.length} Masterpiece Weaves
          </p>
          <Link
            to="/shop"
            className="text-xs text-[#6B1724] hover:underline font-semibold"
          >
            Explore All Categories &rarr;
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="bg-white p-12 text-center rounded border border-[#C5A059]/30">
            <p className="font-serif text-xl font-bold text-[#6B1724]">
              New loom releases arriving soon for this category.
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-block bg-[#6B1724] text-white px-6 py-2 rounded text-xs uppercase font-semibold"
            >
              Browse All Available Sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
