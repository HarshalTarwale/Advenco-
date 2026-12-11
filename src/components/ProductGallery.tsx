import Image from "next/image";
import Link from "next/link";

const photographs = [
  { src: "/images/products/dayandnight2.webp", alt: "Alternating sheer and opaque day and night fabric at a window beside a plant", title: "Day and night layers", href: "/day-and-night-blinds/" },
  { src: "/images/products/perfectfitshutter4.webp", alt: "White framed shutters fitted across glazed French doors", title: "Shutters at glazed doors", href: "/shutters/" },
  { src: "/images/products/woodvenetianblinds6.webp", alt: "White Venetian slats tilted open at a window overlooking a garden", title: "Adjustable Venetian slats", href: "/wooden-window-blinds/" },
  { src: "/images/products/perfectfitblinds4.webp", alt: "Individual framed blinds fitted close to the glass in two window panes", title: "Blinds within the frame", href: "/perfect-fit-blinds/" },
];

export default function ProductGallery() {
  return <section aria-labelledby="gallery-heading" className="bg-white py-16 lg:py-24"><div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">At the window</p><h2 id="gallery-heading" className="mt-4 font-heading text-3xl font-semibold text-advenco-graphite sm:text-4xl">See the styles in a room</h2><p className="mt-5 max-w-2xl leading-relaxed text-advenco-muted">Take a closer look at fabric layers, adjustable slats and how different blinds sit at the window.</p>
    <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{photographs.map(photo => <Link key={photo.src} href={photo.href} className="group"><figure><div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-advenco-alabaster"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain" /></div><figcaption className="mt-4 text-sm font-semibold text-advenco-graphite group-hover:text-advenco-teal">{photo.title} <span aria-hidden="true">→</span></figcaption></figure></Link>)}</div>
  </div></section>;
}
