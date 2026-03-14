import React from 'react';

const HeroSection = ({ darkMode }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 py-20 overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">

        {/* ── Background huge "2024" text ── */}
        <div className="absolute -top-20 -left-10 opacity-[0.04] select-none pointer-events-none hidden lg:block">
          <span className="text-[22rem] font-black leading-none uppercase tracking-tighter text-slate-900 dark:text-white">
            2026
          </span>
        </div>

        {/* ── Left: Text Content ── */}
        <div className="lg:col-span-5 z-10">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-12 bg-primary"></span>
            <span className="uppercase text-[10px] tracking-[0.3em] font-bold text-primary">
              High Fashion Footwear
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif italic text-7xl md:text-8xl lg:text-9xl leading-[0.9] mb-10 text-slate-900 dark:text-white">
            The Obsidian <br />
            <span className="ml-12 md:ml-24"> Sovereign</span>
          </h1>

          {/* Body copy */}
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md leading-relaxed mb-12 font-light">
            Where architectural silhouette meets the artisan's touch. A masterclass
            in sculptural precision and unparalleled comfort.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button
              id="btn-shop"
              onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
              className="bg-primary hover:bg-emerald-900 text-white px-10 py-5 text-xs uppercase tracking-widest font-bold transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Shop The Collection
            </button>
            <button 
              id="btn-film"
              onClick={() => window.open('https://www.etsy.com/listing/4470797041/handmade-mens-black-woven-leather?ref=shop_home_active_3&frs=1&logging_key=b0c61a13b878bcb708309540f974b008551ac003%3A4470797041', '_blank')}
              className="border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-900 dark:text-white px-10 py-5 text-xs uppercase tracking-widest font-bold transition-all"
            >
              View Shoe
            </button>
          </div>
        </div>

        {/* ── Right: Shoe Showcase ── */}
        <div className="lg:col-span-7 relative flex justify-center items-center">
          {/* Decorative background block */}
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900/50 scale-95 translate-x-10 translate-y-10 -z-10 transition-colors duration-300"></div>

          {/* Shoe image with tilt hover */}
          <div className="hover-tilt relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] flex items-center justify-center">
            <img
              src={darkMode ? "/shoe-hero.png" : "/shoeherolight.png"}
              alt="Luxury emerald green dress shoe"
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] hero-image-blend transition-all duration-700 object-contain"
            />
          </div>

          {/* Side vertical label */}
          <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 flex-col items-center gap-3">
            <span className="h-12 w-px bg-slate-300 dark:bg-slate-700"></span>
            <span className="text-vertical text-[9px] tracking-[0.3em] uppercase font-bold text-slate-400 dark:text-slate-600">
              AW — 2024
            </span>
            <span className="h-12 w-px bg-slate-300 dark:bg-slate-700"></span>
          </div>
        </div>
      </div>

      {/* ── Bottom label strip ── */}
      <div className="max-w-7xl mx-auto w-full mt-20 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-colors duration-300">
        <div className="flex items-center gap-4">
          <span className="w-2 h-2 rounded-full bg-primary"></span>
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 dark:text-slate-500">
            Handcrafted in Florence
          </span>
        </div>
        <div className="flex items-center gap-8 text-xs uppercase tracking-[0.15em] text-slate-400 dark:text-slate-600 font-medium">
          <span>EU — 36 to 46</span>
          <span className="h-px w-6 bg-current"></span>
          <span>Limited — 200 pairs</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
