import Link from "next/link";

export default function MidPageCTA({ productName }: { productName: string }) {
  return <section className="bg-advenco-alabaster py-10"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-12 lg:px-20"><div><p className="text-xs font-semibold uppercase tracking-widest text-advenco-teal">Need some advice?</p><h2 className="mt-2 font-heading text-xl font-semibold text-advenco-graphite">Find the right {productName.toLowerCase()} for your space.</h2></div><Link href="#contact" className="shrink-0 rounded-sm bg-advenco-teal px-6 py-4 text-sm font-bold text-white hover:bg-advenco-teal-dark">Request a Quote</Link></div></section>;
}

export function productNameFromSlug(slug: string): string {
  const overrides: Record<string, string> = { "blinds-screens": "Screen Blinds", "roofline-window-blinds": "Roof Window and Skylight Blinds" };
  return overrides[slug] ?? slug.replaceAll("-", " ");
}
