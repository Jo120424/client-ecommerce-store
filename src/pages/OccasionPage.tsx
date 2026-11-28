import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { OCCASIONS_DATA } from "../data/occasions";
import { PRODUCTS_DATA } from "../data/products";
import { ProductCard } from "../components/common/ProductCard";
import { QuickViewModal } from "../components/common/QuickViewModal";
import { Product } from "../types";
import { ChevronRight, ArrowLeft, Sparkles } from "lucide-react";

export const OccasionPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const occasion = OCCASIONS_DATA.find((o) => o.slug === slug);
  const products = PRODUCTS_DATA.filter(
    (p) =>
      occasion &&
      p.occasion.some((occ) => occ.toLowerCase() === occasion.name.toLowerCase())
  );

  if (!occasion) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-[#1C1917]">Occasion Edit Not Found</h2>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#CA8A04] text-white px-6 py-2.5 rounded text-xs uppercase font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF5] min-h-screen pb-20">
      {/* Occasion Hero Banner */}
      <div className="relative bg-[#CA8A04] text-[#FFFDF5] py-16 sm:py-24 overflow-hidden border-b border-[#FCE762]">
        <img
          src={occasion.image}
          alt={occasion.name}
          className="w-full h-full object-cover object-center absolute inset-0 filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/95 via-[#292524]/75 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center gap-1.5 text-xs text-[#FCE762] uppercase tracking-wider font-medium">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#FFFDF5]/60" />
            <Link to="/shop" className="hover:underline">Occasion Edits</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#FFFDF5]/60" />
            <span className="text-[#FFFDF5]">{occasion.name}</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#CA8A04] border border-[#FCE762] rounded text-[11px] font-semibold text-[#FFFDF5] tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FCE762]" />
            <span>{occasion.badgeText}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFDF5]">
            {occasion.name} Sarees & Royal Ensembles
          </h1>

          <p className="text-base text-[#FCE762] font-serif italic">
            "{occasion.tagline}"
          </p>

          <p className="text-sm text-[#FFFDF5]/85 max-w-2xl font-light leading-relaxed">
            {occasion.description}
          </p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center justify-between pb-6 border-b border-[#FCE762]/20 mb-8">
          <p className="text-xs font-semibold text-[#1C1917] uppercase tracking-wider">
            Curated {products.length} Heirlooms for {occasion.name}
          </p>
          <Link
            to="/shop"
            className="text-xs text-[#1C1917] hover:underline font-semibold"
          >
            Explore All Weaves &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
