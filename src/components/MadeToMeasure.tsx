import Image from "next/image";
import Link from "next/link";
import { imagery } from "@/data/imagery";

const products = [
  { name: "Roller Blinds", href: "/roller-blinds/", image: imagery.roller, description: "A simple fabric blind that rolls neatly away. Compare light-filtering and blackout options." },
  { name: "Roman Blinds", href: "/roman-blinds/", image: imagery.roman, description: "Soft fabric folds for a warmer, more traditional window finish." },
  { name: "Wooden Blinds", href: "/wooden-window-blinds/", image: imagery.wood, description: "Horizontal slats in wood finishes and painted colours, with adjustable light and privacy." },
  { name: "Aluminium Venetian Blinds", href: "/aluminium-venetian-blinds/", image: imagery.aluminium, description: "Slim, adjustable slats for managing daylight and privacy." },
  { name: "Vertical Blinds", href: "/vertical-blinds/", image: imagery.verticalPlain, description: "Adjustable fabric louvres for larger windows and patio doors." },
  { name: "Day and Night Blinds", href: "/day-and-night-blinds/", image: imagery.dayNight, description: "Alternating sheer and opaque fabric panels for flexible light control." },
  { name: "Perfect Fit Blinds", href: "/perfect-fit-blinds/", image: imagery.perfectFit, description: "In-frame blinds for compatible windows and doors. We’ll help check the fitting." },
  { name: "Plantation Shutters", href: "/shutters/", image: imagery.shutters, description: "Adjustable shutter louvres for a classic look and everyday privacy." },
];

export default function MadeToMeasure() {
  return <section id="made-to-measure" aria-labelledby="collection-heading" className="bg-white py-16 lg:py-24"><div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">Explore the range</p>
    <h2 id="collection-heading" className="mt-4 font-heading text-3xl font-semibold text-advenco-graphite sm:text-4xl">Blinds and shutters for your home</h2>
    <p className="mt-5 max-w-2xl leading-relaxed text-advenco-muted">From a soft fabric finish to adjustable slats, compare the styles and find out what suits your room. Our team can advise on the options available for your windows.</p>
    <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{products.map(product => <Link key={product.href} href={product.href} className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-advenco-teal"><div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-advenco-alabaster"><Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /></div><h3 className="mt-5 font-heading text-lg font-semibold text-advenco-graphite group-hover:text-advenco-teal">{product.name} <span aria-hidden="true">→</span></h3><p className="mt-2 text-sm leading-relaxed text-advenco-muted">{product.description}</p></Link>)}</div>
    <nav aria-label="More ways to choose blinds" className="mt-12 flex flex-wrap gap-3 border-t border-advenco-border pt-8">{[
      ["Bathroom Blinds", "/bathroom-window-blinds/"], ["Office Blinds", "/office-window-blinds/"],
      ["Roof Window and Skylight Blinds", "/roofline-window-blinds/"], ["Screen Blinds", "/blinds-screens/"],
    ].map(([name, href]) => <Link key={href} href={href} className="rounded-sm border border-advenco-border px-4 py-3 text-sm font-semibold text-advenco-graphite hover:border-advenco-teal hover:text-advenco-teal">{name} →</Link>)}</nav>
  </div></section>;
}
