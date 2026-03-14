import { useState } from "react";

const craftsItems = [
  {
    num: "01",
    title: "Tri-Tone Leather Panels",
    desc: "Each panel — cognac, forest green, and cobalt blue — is hand-cut from full-grain vegetable-tanned hides, ensuring crisp color boundaries that never bleed.",
  },
  {
    num: "02",
    title: "Brogue Artistry",
    desc: "Every perforation is hand-punched with surgical precision. The wingtip medallion pattern takes a single artisan four hours to complete on each shoe.",
  },
  {
    num: "03",
    title: "Contrast Stitching",
    desc: "Seventeen individual stitch lines. Three thread colors. One obsessive commitment to making the seams as beautiful as the leather they bind.",
  },
];

export default function CraftsmanshipSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="craftsmanship"
      style={{
        backgroundColor: "#221016",
        color: "#f8f6f6",
        padding: "6rem 1.5rem",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Subtle radial overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          background:
            "radial-gradient(circle at center, #b59b6d, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        {/* Image */}
        <div style={{ flex: "1 1 340px", minWidth: 280 }}>
          <div
            style={{
              aspectRatio: "4/5",
              overflow: "hidden",
              background: "rgba(248,246,246,0.05)",
            }}
          >
            <img
              src="15.jpg"
              alt="Artisan hand-stitching leather shoe"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: hovered ? "grayscale(0%)" : "grayscale(100%)",
                transition: "filter 700ms ease",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: "1 1 340px", minWidth: 280 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              lineHeight: 1.25,
              marginBottom: "2.5rem",
            }}
          >
            The Art of <br />
            <span style={{ fontStyle: "italic", color: "#b59b6d" }}>
              True Craftsmanship
            </span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {craftsItems.map((item) => (
              <div key={item.num} style={{ display: "flex", gap: "1.5rem" }}>
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: "1.5rem",
                    color: "#b59b6d",
                    flexShrink: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {item.num}
                </span>
                <div>
                  <h4
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      marginBottom: "0.5rem",
                      color: "#f8f6f6",
                    }}
                  >
                    {item.title}
                  </h4>
                  <p
                    style={{
                      color: "rgba(248,246,246,0.6)",
                      fontWeight: 300,
                      lineHeight: 1.75,
                      fontSize: "0.95rem",
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
