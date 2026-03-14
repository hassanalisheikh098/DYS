import React from 'react';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-12">
          <a
            href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
            className="text-2xl font-black tracking-tighter uppercase italic text-slate-900 dark:text-white hover:text-primary dark:hover:text-emerald-400 transition-colors"
          >
            DYS.
          </a>
          <nav className="hidden md:flex items-center gap-8 uppercase text-[10px] tracking-[0.2em] font-bold text-slate-900 dark:text-slate-100">
            {[
              { label: 'The Edit', href: '#editorial' },
              { label: 'Craftsmanship', href: '#craftsmanship' },
              { label: 'Testimonials', href: '#testimonials' },
              { label: 'Inner Circle', href: '#newsletter' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-primary dark:hover:text-emerald-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button
            id="btn-search"
            aria-label="Search"
            onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors rounded"
          >
            <span className="material-symbols-outlined !text-xl text-slate-700 dark:text-slate-300">
              search
            </span>
          </button>

          {/* Cart */}
          <button
            id="btn-cart"
            onClick={() => window.open('https://dreamyourstep.etsy.com', '_blank')}
            aria-label="Shopping bag"
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors relative rounded"
          >
            <span className="material-symbols-outlined !text-xl text-slate-700 dark:text-slate-300">
              shopping_bag
            </span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </button>

          {/* Dark mode toggle */}
          <button
            id="btn-darkmode"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors rounded"
          >
            <span className="material-symbols-outlined !text-xl text-slate-700 dark:text-slate-300">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile menu */}
          <button
            id="btn-menu"
            aria-label="Open menu"
            className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors rounded"
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
