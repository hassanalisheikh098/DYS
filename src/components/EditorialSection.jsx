import React, { useState } from "react";

const items = [
  {
    tag: "Precision",
    title: "The Oxblood Senator",
    description: "Engineered for 12-hour movement without compromising the avant-garde aesthetic.",
    img: "/11.jpg",
    link: "https://www.etsy.com/listing/4466559170/handmade-mens-brown-leather-slip-on?ref=shop_home_feat_1&frs=1&logging_key=d50f21db26f103af26448d0e2cece395cadff006%3A4466559170",
    offset: false,
  },
  {
    tag: "Material",
    title: "The Denim Consul",
    description: "Responsibly sourced leather from heritage tanneries in Northern Italy.",
    img: "/12.png",
    link: "https://www.etsy.com/listing/4470827458/mens-blue-suede-loafers-luxury-slip-on?click_key=04012cd2faa9e5e5d9c6e1fe42de64df5f5d9702%3A4470827458&click_sum=3dd056e0&ref=shop_home_active_1&frs=1",
    offset: true,
  },
  {
    tag: "Philosophy",
    title: "The Onyx Patriarch",
    description: "Minimalist branding for those who understand that true style never shouts.",
    img: "/13.jpg",
    link: "https://www.etsy.com/listing/4461765758/mens-handmade-black-leather-dress-shoes?click_key=58174e4cc7fbf8a4bf64145c9e2bd44665f948f2%3A4461765758&click_sum=8231d1be&ref=shop_home_active_18&frs=1",
    offset: false,
  },
];

function EditorialCard({ tag, title, description, img, link, offset }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`group cursor-pointer${offset ? " md:translate-y-12" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => window.open(link, '_blank')}
    >
      <div className="aspect-[3/4] overflow-hidden bg-slate-200 mb-6 relative">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ transform: hovered ? "scale(1.1)" : "scale(1)", transition: "transform 700ms" }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
          style={{
            background: "rgba(6, 78, 59, 0.15)", // Using primary green tone
            opacity: hovered ? 1 : 0,
          }}
        />
      </div>
      <p className="text-[10px] uppercase tracking-widest font-bold mb-2 opacity-50">{tag}</p>
      <h3
        className="font-serif text-2xl mb-4 transition-colors duration-200"
        style={{ color: hovered ? "#064e3b" : "inherit" }} // Using primary green tone
      >
        {title}
      </h3>
      <p className="text-sm font-light text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}

export default function EditorialSection() {
  return (
    <section id="editorial" className="py-32 bg-slate-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <h2 className="font-serif italic text-5xl md:text-6xl max-w-xl text-slate-900 dark:text-white leading-tight">
            Curated for the modern visionary.
          </h2>
          <a
            href="https://dreamyourstep.etsy.com" target="_blank" rel="noreferrer"
            className="text-xs uppercase tracking-[0.3em] font-bold border-b-2 border-primary pb-2 whitespace-nowrap text-slate-900 dark:text-white hover:text-primary transition-colors"
          >
            View Full Editorial
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item) => (
            <EditorialCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
