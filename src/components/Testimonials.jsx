import React, { useState } from 'react';

const testimonials = [
  {
    id: 't1',
    quote: "I have worn Berluti, John Lobb, and Cleverley. Vanguard surpasses them all in finishing and in the quality of the last. My pair has lived through three continents and still glows.",
    author: "Alexandre D.",
    role: "Collector, Geneva",
    rating: 5,
  },
  {
    id: 't2',
    quote: "The Ivory Chelsea arrived in the most beautiful box I have ever received. The shoe itself is a sculpture. I wore them to an opening at White Cube and received exactly seventeen compliments.",
    author: "Isla M.",
    role: "Gallerist, London",
    rating: 5,
  },
  {
    id: 't3',
    quote: "Ordered the Obsidian Monk for my son's wedding. The monogram service was impeccable. Three months later, he still wears them to every black-tie event. Worth every cent.",
    author: "Roberto F.",
    role: "Architect, Milan",
    rating: 5,
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      className="py-28 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">
                Clientèle
              </span>
            </div>
            <h2 className="font-serif italic text-5xl md:text-6xl text-slate-900 dark:text-white leading-tight">
              Worn &amp; Loved
            </h2>
          </div>
          <p className="text-slate-400 text-sm font-light max-w-xs md:max-w-sm leading-relaxed">
            Verified reviews from our clients. Each pair is made to outlast a thousand opinions.
          </p>
        </div>

        {/* Active testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">

          {/* Quote block */}
          <div className="lg:col-span-8 border border-slate-100 dark:border-slate-800 p-10 md:p-16 flex flex-col gap-8 relative">
            {/* Big quote mark */}
            <span
              className="absolute top-4 right-8 text-[10rem] leading-none font-serif text-slate-100 dark:text-slate-900 select-none"
              aria-hidden="true"
            >
              "
            </span>

            {/* Stars */}
            <div className="flex gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} className="text-primary text-sm">★</span>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-serif italic text-2xl md:text-3xl text-slate-800 dark:text-slate-200 leading-relaxed relative z-10">
              "{t.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4 mt-auto">
              <span className="w-10 h-px bg-primary" />
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">{t.author}</p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Selector panel */}
          <div className="lg:col-span-4 border border-l-0 border-slate-100 dark:border-slate-800 flex flex-col">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActive(i)}
                className={`flex-1 flex flex-col gap-1 px-8 py-8 text-left border-b border-slate-100 dark:border-slate-800 last:border-b-0 transition-all duration-300 group
                  ${active === i ? 'bg-primary text-white' : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
              >
                <span className={`font-bold text-sm ${active === i ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {item.author}
                </span>
                <span className={`text-[9px] uppercase tracking-widest ${active === i ? 'text-emerald-300' : 'text-slate-400'}`}>
                  {item.role}
                </span>
                <span className={`mt-2 text-[10px] flex gap-0.5 ${active === i ? 'text-emerald-300' : 'text-slate-300 dark:text-slate-700'}`}>
                  {'★'.repeat(item.rating)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-light">
            4.9 / 5.0 Average — Based on verified purchases
          </p>
          <a
            href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
            className="text-[10px] uppercase tracking-widest font-bold text-slate-500 hover:text-primary dark:hover:text-emerald-400 transition-colors"
          >
            Read All Reviews →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
