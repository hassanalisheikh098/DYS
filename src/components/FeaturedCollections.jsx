import React, { useState } from 'react';

const products = [
  {
    id: 'p1',
    name: 'The Emerald Cap-Toe',
    subtitle: 'Oxford',
    price: '€1,850',
    tag: 'Bestseller',
    accent: 'bg-emerald-900',
    image: '/shoe-1.png',
    fallbackGradient: 'from-emerald-950 to-emerald-800',
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Burnished calfskin upper. Blake rapid-stitched Dainite sole.',
  },
  {
    id: 'p2',
    name: 'The Obsidian Monk',
    subtitle: 'Double Strap',
    price: '€2,100',
    tag: 'New Arrival',
    accent: 'bg-slate-900',
    image: '/shoe-2.png',
    fallbackGradient: 'from-slate-950 to-slate-800',
    sizes: ['39', '40', '41', '42', '43', '44'],
    description: 'Patent leather finish. Gold-plated buckles. Leather sole.',
  },
  {
    id: 'p3',
    name: 'The Ivory Chelsea',
    subtitle: 'Boot',
    price: '€2,450',
    tag: 'Limited — 50',
    accent: 'bg-stone-200',
    image: '/shoe-3.png',
    fallbackGradient: 'from-stone-300 to-stone-100',
    sizes: ['40', '41', '42', '43'],
    description: 'Ivory suede with hand-painted welt. Elasticated side gore.',
  },
];

const ProductCard = ({ product }) => {
  const [hoveredSize, setHoveredSize] = useState(null);

  return (
    <article
      id={`product-${product.id}`}
      className="group relative flex flex-col bg-white dark:bg-[#111] border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors duration-300"
    >
      {/* Tag */}
      <span className="absolute top-4 left-4 z-10 bg-primary text-white text-[9px] uppercase tracking-widest font-bold px-3 py-1">
        {product.tag}
      </span>

      {/* Image area */}
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${product.fallbackGradient} flex items-center justify-center`}
      >
        <img
          src={product.image}
          alt={product.name}
          onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
          onError={(e) => { e.currentTarget.style.opacity = '0'; }}
          className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105 drop-shadow-2xl cursor-pointer"
        />
        {/* Quick-add overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end justify-center pb-6">
          <button
            onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
            className="
              translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
              transition-all duration-300
              bg-white text-slate-900 text-[10px] uppercase tracking-widest font-bold px-8 py-3
              hover:bg-primary hover:text-white
            "
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col p-6 gap-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-slate-400 dark:text-slate-600 mb-1">
              {product.subtitle}
            </p>
            <h3 className="font-serif italic text-xl text-slate-900 dark:text-white leading-tight">
              {product.name}
            </h3>
          </div>
          <span className="text-base font-semibold text-slate-900 dark:text-white whitespace-nowrap">
            {product.price}
          </span>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-500 leading-relaxed font-light">
          {product.description}
        </p>

        {/* Size picker */}
        <div>
          <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 mb-2">
            Select Size (EU)
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onMouseEnter={() => setHoveredSize(s)}
                onMouseLeave={() => setHoveredSize(null)}
                className={`w-9 h-9 flex items-center justify-center text-xs font-bold border transition-all
                  ${hoveredSize === s
                    ? 'border-primary bg-primary text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary'
                  }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Bag CTA */}
        <button
          onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
          className="mt-auto w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 text-xs uppercase tracking-widest font-bold
            hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-colors duration-300"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
};

const FeaturedCollections = () => {
  return (
    <section
      id="collections"
      className="py-28 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">
                AW 2024
              </span>
            </div>
            <h2 className="font-serif italic text-5xl md:text-6xl text-slate-900 dark:text-white leading-tight">
              The Edit
            </h2>
          </div>
          <a
            href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
            className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-emerald-400 transition-colors group"
          >
            View All Styles
            <span className="h-px w-8 bg-current transition-all group-hover:w-12" />
          </a>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 dark:bg-slate-800">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 dark:text-slate-600">
          <span>Free Worldwide Shipping on Orders Over €500</span>
          <span className="h-px flex-1 mx-8 bg-slate-100 dark:bg-slate-800 hidden sm:block" />
          <span>Complimentary Gift Wrapping Available</span>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
