import React from 'react';

const navLinks = {
  Collections: [
    'Blue Suede Loafers',
    'Black Leather Loafers',
    'Brown Leather Slip-On',
    'Black Woven Leather Tassel',
    'Brown Croc Embossed Penny',
    'Burgundy Oxford Dress Shoes'
  ],
  Company: ['Our Story', 'The Atelier', 'Sustainability', 'Press'],
  Service: ['Sizing Guide', 'Care & Repair', 'Bespoke Orders', 'Returns'],
  Legal: ['Privacy Policy', 'Terms of Sale', 'Cookie Preferences', 'Modern Slavery Act'],
};

const socials = [
  { label: 'Instagram', icon: 'photo_camera' },
  { label: 'Pinterest', icon: 'interests' },
  { label: 'YouTube', icon: 'play_circle' },
  { label: 'Spotify', icon: 'headphones' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-slate-950 text-slate-400 pt-20 pb-10 px-6 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Top row: brand + nav columns */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">

          {/* Brand identity */}
          <div className="col-span-2">
            <a
              href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
              className="text-3xl font-black tracking-tighter uppercase italic text-white hover:text-emerald-400 transition-colors"
            >
              DYS.
            </a>
            <p className="mt-5 text-sm font-light leading-relaxed text-slate-500 max-w-xs">
              "Handmade leather shoes for those who walk with intention. Dream Your Step was built on one belief — exceptional style begins with purpose. Each pair, a quiet statement. Each step, yours."
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-8">
              {socials.map((s) => (
                <button
                  key={s.label}
                  id={`btn-social-${s.label.toLowerCase()}`}
                  aria-label={s.label}
                  onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
                  className="w-9 h-9 flex items-center justify-center border border-slate-800 hover:border-emerald-700 hover:bg-emerald-900/20 text-slate-500 hover:text-emerald-400 transition-all duration-300"
                >
                  <span className="material-symbols-outlined !text-base">{s.icon}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(navLinks).map(([title, links]) => (
            <div key={title} className="col-span-1">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white mb-5">
                {title}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
                      className="text-sm font-light hover:text-white hover:translate-x-0.5 inline-block transition-all duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-900 pt-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">

            {/* Copyright */}
            <p className="text-[11px] text-slate-600 font-light tracking-wide">
              © {year} Vanguard Footwear Ltd. All rights reserved. Registered in England &amp; Wales No. 12345678.
            </p>

            {/* Crafted note */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-emerald-900" />
              <span className="text-[10px] uppercase tracking-widest text-slate-700 font-bold">
                Handcrafted in Florence 
              </span>
              <span className="h-px w-8 bg-emerald-900" />
            </div>

            {/* Scroll to top */}
            <button
              id="btn-scroll-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-slate-600 hover:text-emerald-400 transition-colors"
            >
              Back To Top
              <span className="material-symbols-outlined !text-sm">arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
