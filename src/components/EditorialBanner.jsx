import React from 'react';

const EditorialBanner = () => {
  return (
    <section
      id="editorial"
      className="relative overflow-hidden bg-[#0a1a12] dark:bg-[#060f0a] py-0 transition-colors duration-300"
    >
      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

        {/* ── Left: Dramatic text ── */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-24 lg:py-0 relative z-10">

          {/* Big background word */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-[0.04] select-none pointer-events-none hidden lg:block">
            <span className="text-[18rem] font-black uppercase leading-none text-white">A</span>
          </div>

          <div className="relative">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-10 bg-emerald-500" />
              <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-emerald-400">
                Atelier
              </span>
            </div>

            <h2 className="font-serif italic text-5xl md:text-6xl xl:text-7xl text-white leading-[0.9] mb-8">
              Made for Those<br />
              Who Move<br />
              <span className="text-emerald-400">Silently.</span>
            </h2>

            <p className="text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-sm mb-10">
              Every stitch is an intention. Every curve, a decision. Our atelier in Florence
              works each pair by hand — 68 hours of craft distilled into a single silhouette.
            </p>

            <div className="flex items-center gap-6">
              <button
                id="btn-atelier"
                onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
                className="border border-emerald-700 hover:bg-emerald-700 text-white px-8 py-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300"
              >
                Visit The Atelier
              </button>
              <a
                href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-slate-500 hover:text-emerald-400 transition-colors group"
              >
                Read Story
                <span className="h-px w-5 bg-current transition-all group-hover:w-8" />
              </a>
            </div>
          </div>
        </div>

        {/* ── Right: Image collage ── */}
        <div className="relative bg-gradient-to-br from-emerald-950/40 to-black flex items-center justify-center p-8 lg:p-16">
          {/* Decorative lines */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-0 right-0 h-px bg-emerald-500" />
            <div className="absolute top-3/4 left-0 right-0 h-px bg-emerald-500" />
            <div className="absolute top-0 bottom-0 left-1/4 w-px bg-emerald-500" />
            <div className="absolute top-0 bottom-0 right-1/4 w-px bg-emerald-500" />
          </div>

          {/* Large shoe image */}
          <div className="relative w-full max-w-xs aspect-square flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-900/20 blur-3xl scale-75" />
            <img
              src="/shoe-hero.png"
              alt="Vanguard editorial shoe"
              onError={(e) => { e.currentTarget.style.opacity = '0.1'; }}
              className="relative w-full h-full object-contain drop-shadow-[0_40px_60px_rgba(6,78,59,0.5)] transition-all duration-700 hover:scale-105"
            />
          </div>

          {/* Floating stat cards */}
          <div className="absolute top-8 right-8 bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-4 text-right">
            <p className="text-2xl font-black text-white">68h</p>
            <p className="text-[9px] uppercase tracking-widest text-slate-400 mt-0.5">Of Craft</p>
          </div>
          <div className="absolute bottom-8 left-8 bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-4">
            <p className="text-2xl font-black text-emerald-400">200</p>
            <p className="text-[9px] uppercase tracking-widest text-slate-400 mt-0.5">Pairs Made</p>
          </div>
          <div className="absolute bottom-8 right-8 bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-4">
            <p className="text-2xl font-black text-white">1923</p>
            <p className="text-[9px] uppercase tracking-widest text-slate-400 mt-0.5">Est. Florence</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialBanner;
