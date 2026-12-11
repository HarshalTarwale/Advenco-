/**
 * Hero Component — Advenco Blinds & Shutters
 *
 * Single full-width hero image with headline, body copy and two CTAs.
 * While the Christmas theme is on (src/data/seasonalTheme.ts) it shows a
 * festive room photo with gentle snowfall.
 */

import Link from "next/link";
import Snowfall from "@/components/Snowfall";
import { seasonalTheme } from "@/data/seasonalTheme";

const standardImage = {
  src: "/images/stock/photo-1758448756207-54505680d130.jpg",
  alt: "Transform Your Space with Elegance — Advenco Blinds",
};

export default function HeroSlider() {
  const image = seasonalTheme.enabled
    ? { src: seasonalTheme.heroImage, alt: seasonalTheme.heroAlt }
    : standardImage;

  return (
    <section
      id="hero"
      className="relative w-full h-[80vh] min-h-[560px] max-h-[900px] overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image */}
      <div
        role="img"
        aria-label={image.alt}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image.src})` }}
      />

      {/* Dark overlay for text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/10"
        aria-hidden="true"
      />

      {/* Christmas snowfall */}
      {seasonalTheme.enabled && <Snowfall />}

      {/* Hero content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        {seasonalTheme.enabled && (
          <p className="text-[#f2d49b] text-lg sm:text-xl font-medium mb-3 animate-fade-in-up">
            &#10052; {seasonalTheme.saleText}
          </p>
        )}

        <p
          className="text-white/70 text-[11px] sm:text-xs font-normal tracking-[0.25em] uppercase mb-5 animate-fade-in-up"
          style={{ animationFillMode: "both", fontFamily: "var(--font-body, 'Space Grotesk', sans-serif)" }}
        >
          Premium Blinds &amp; Shutters &mdash; Made in Britain
        </p>

        <h1
          className="text-white animate-fade-in-up delay-100 mb-6 leading-[1.15]"
          style={{
            fontFamily: "var(--font-heading, 'Outfit', sans-serif)",
            fontSize: "clamp(2.25rem, 5vw, 4.5rem)",
            animationFillMode: "both",
          }}
        >
          <span style={{ fontWeight: 300, display: "block" }}>Transform Your Space with</span>
          <span style={{ fontWeight: 700, fontStyle: "italic", display: "block" }}>Elegance</span>
        </h1>

        <p
          className="text-white/80 text-sm sm:text-base max-w-lg mb-9 leading-relaxed animate-fade-in-up delay-200"
          style={{ animationFillMode: "both", fontFamily: "var(--font-body, 'Space Grotesk', sans-serif)", fontWeight: 400 }}
        >
          Discover premium window blinds and shutters that blend style, innovation, and comfort to elevate your home.
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300" style={{ animationFillMode: "both" }}>
          {/* Primary CTA — scrolls to the on-page "Get In Touch" quote form */}
          <Link
            id="hero-design-your-view-btn"
            href="#contact"
            className="flex items-center gap-2 px-7 py-3.5 bg-[#00aeef] hover:bg-[#0099d4] text-white text-sm font-bold tracking-widest uppercase transition-colors rounded-sm"
          >
            Design Your View
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          {/* Secondary CTA — external shop link */}
          <a
            id="hero-explore-collection-btn"
            href="https://www.onlineblindsexpress.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-gray-50 text-[#1e293b] text-sm font-bold tracking-widest uppercase transition-colors rounded-sm"
          >
            Explore Collection
          </a>
        </div>
      </div>
    </section>
  );
}
