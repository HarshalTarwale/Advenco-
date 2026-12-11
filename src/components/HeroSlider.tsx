import Image from "next/image";
import Link from "next/link";
import Snowfall from "@/components/Snowfall";
import { seasonalTheme } from "@/data/seasonalTheme";

export default function HeroSlider() {
  return (
    <section id="hero" className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-advenco-graphite lg:min-h-[720px]">
      <Image
        src={seasonalTheme.enabled ? seasonalTheme.heroImage : "/images/hero/advenco-hero-shutters.webp"}
        alt={seasonalTheme.enabled ? seasonalTheme.heroAlt : "Living room with white plantation shutters"}
        fill sizes="100vw" preload className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/20" />
      {seasonalTheme.enabled && <Snowfall />}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-12 lg:px-20">
        {seasonalTheme.enabled && (
          <p className="mb-3 text-lg font-medium text-[#f2d49b] sm:text-xl">&#10052; {seasonalTheme.saleText}</p>
        )}
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Advenco Blinds &amp; Shutters</p>
        <h1 className="max-w-3xl font-heading text-4xl font-light leading-tight text-white sm:text-5xl lg:text-6xl">Find the Right Blinds and Shutters <span className="block font-bold italic">for Your Home</span></h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">Explore styles, colours, fabrics and finishes to suit your home, with made-to-measure options for a range of windows. Our team can help you choose what works best for your room.</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="#made-to-measure" className="rounded-sm bg-advenco-teal px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-advenco-teal-dark">View Our Blinds</Link>
          <Link href="#contact" className="rounded-sm bg-white px-7 py-4 text-sm font-bold text-advenco-graphite transition-colors hover:bg-slate-100">Request a Quote</Link>
        </div>
      </div>
    </section>
  );
}
