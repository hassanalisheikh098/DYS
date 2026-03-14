import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Select',
    body: 'Our master curriers source only Grade A calfskin from Tuscan tanneries — full-aniline, vegetable-tanned over 60 days.',
  },
  {
    num: '02',
    title: 'Last',
    body: 'Each shoe is built on a bespoke wooden last. Three decades of foot-form data distilled into a single, perfect template.',
  },
  {
    num: '03',
    title: 'Stitch',
    body: 'Blake rapid and Goodyear welted construction, hand-stitched at 17 passes per inch. No glue. No compromise.',
  },
  {
    num: '04',
    title: 'Patina',
    body: 'Our finishers hand-burnish each pair with antique wax, building depth and character that only improves with age.',
  },
];

const stats = [
  { value: '1923', label: 'Established' },
  { value: '68h', label: 'Per Pair' },
  { value: '4', label: 'Generations' },
  { value: '200', label: 'Pairs / Year' },
];

const Craftsmanship = () => {
  return (
    <section
      id="craftsmanship"
      className="py-28 px-6 bg-slate-50 dark:bg-[#0d0d0d] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">
                The Process
              </span>
            </div>
            <h2 className="font-serif italic text-5xl md:text-6xl text-slate-900 dark:text-white leading-tight">
              Four Steps.<br />One Obsession.
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-slate-600 dark:text-slate-400 text-lg font-light leading-relaxed">
              No pair leaves our workshop without passing through the hands of at least
              twelve artisans. Every element — from the Florentine leather to the hand-carved
              heel — is chosen for longevity over convenience.
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800 mb-20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white dark:bg-[#0d0d0d] px-8 py-10 flex flex-col gap-2"
            >
              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">{s.value}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Process steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="bg-white dark:bg-[#0d0d0d] p-8 flex flex-col gap-5 group hover:bg-primary dark:hover:bg-primary transition-colors duration-500"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-emerald-800 dark:group-hover:text-emerald-900 transition-colors duration-500 leading-none">
                  {step.num}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden lg:block h-px flex-1 mx-4 bg-slate-200 dark:bg-slate-700 group-hover:bg-emerald-800 transition-colors duration-500" />
                )}
              </div>
              <h3 className="font-serif italic text-2xl text-slate-900 dark:text-white group-hover:text-white transition-colors duration-500">
                {step.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-500 group-hover:text-emerald-200 font-light leading-relaxed transition-colors duration-500">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-500 dark:text-slate-500 font-light italic">
            "We do not rush. We do not compromise. We simply make better shoes."
            <span className="block mt-1 text-[10px] uppercase tracking-widest not-italic font-bold text-slate-400">
              — Enzo Marcucci, Head Artisan
            </span>
          </p>
          <button
            id="btn-craft-film"
            onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
            className="border border-slate-300 dark:border-slate-700 hover:border-primary hover:bg-primary hover:text-white text-slate-900 dark:text-white px-8 py-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 whitespace-nowrap"
          >
            Watch The Craft Film
          </button>
        </div>
      </div>
    </section>
  );
};

export default Craftsmanship;
