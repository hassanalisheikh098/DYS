import React, { useState } from 'react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="newsletter"
      className="relative py-32 px-6 bg-[#0a1a12] dark:bg-[#060f0a] overflow-hidden transition-colors duration-300"
    >
      {/* Decorative grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(#6ee7b7 1px, transparent 1px), linear-gradient(90deg, #6ee7b7 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Large ghost text */}
      <div className="absolute -bottom-8 left-0 opacity-[0.04] select-none pointer-events-none hidden lg:block">
        <span className="text-[18rem] font-black uppercase leading-none text-white tracking-tighter">VG</span>
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="h-px w-10 bg-emerald-600" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-emerald-400">
            The Inner Circle
          </span>
          <span className="h-px w-10 bg-emerald-600" />
        </div>

        {/* Headline */}
        <h2 className="font-serif italic text-5xl md:text-6xl xl:text-7xl text-white leading-tight mb-6">
          First Access.<br />
          <span className="text-emerald-400">Always.</span>
        </h2>

        <p className="text-slate-400 text-lg font-light leading-relaxed mb-12 max-w-xl mx-auto">
          Join 12,000 discerning collectors who receive early access to new drops,
          private atelier events, and bespoke commission opportunities.
        </p>

        {/* Form */}
        {submitted ? (
          <div className="border border-emerald-700 bg-emerald-900/20 px-8 py-6 inline-flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-emerald-400 !text-3xl">check_circle</span>
            <p className="text-white font-bold text-sm uppercase tracking-widest">You're on the list.</p>
            <p className="text-slate-400 text-xs font-light">Watch your inbox for the next exclusive drop.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
          >
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Your email address"
              className="
                flex-1 bg-white/5 border border-white/10 text-white placeholder:text-slate-600
                px-6 py-4 text-sm font-light outline-none
                focus:border-emerald-600 focus:bg-white/10 transition-all duration-300
              "
            />
            <button
              type="submit"
              id="btn-newsletter"
              className="bg-primary hover:bg-emerald-800 text-white px-8 py-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 whitespace-nowrap border border-primary"
            >
              Join The Circle
            </button>
          </form>
        )}

        {/* Disclaimer */}
        <p className="mt-6 text-[10px] text-slate-600 uppercase tracking-widest">
          No spam. Unsubscribe at any time. We value discretion as much as craft.
        </p>

        {/* Perk pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {['Early Access Drops', 'Atelier Invitations', 'Bespoke Commissions', 'Private Sales'].map((perk) => (
            <span
              key={perk}
              className="border border-white/10 text-slate-400 text-[9px] uppercase tracking-widest px-4 py-2 font-medium"
            >
              {perk}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
