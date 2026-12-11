import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import OurProcess from "@/components/OurProcess";
import MidPageCTA from "@/components/MidPageCTA";
import ImageCredit from "@/components/ImageCredit";
import type { CommercialBlindPageContent } from "@/data/commercialBlindsPages";

export default function CommercialBlindPage({ content }: { content: CommercialBlindPageContent }) {
  const heroIsGuide = content.heroImage.endsWith(".svg");
  return (
    <>
      <Navbar />
      <section className="relative isolate overflow-hidden bg-advenco-graphite">
        {!heroIsGuide && <Image src={content.heroImage} alt={content.heroImageAlt} fill sizes="100vw" preload className="object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/35" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{content.badgeLabel}</p>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl">{content.heroHeadingLines.join(" ").trim()}</h1>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-white/85">{content.heroBody.map(p => <p key={p}>{p}</p>)}</div>
          <Link href="#contact" className="mt-8 inline-block rounded-sm bg-advenco-teal px-7 py-4 text-sm font-bold text-white hover:bg-advenco-teal-dark">Request a Quote</Link>
          {content.imageNotice && <p className="mt-6 max-w-xl text-xs leading-relaxed text-white/70">{content.imageNotice}</p>}
          <div className="mt-4 max-w-xl text-white/70"><ImageCredit src={content.heroImage} /></div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
          <div className={`grid items-center gap-10 lg:gap-16 ${content.sideImage !== content.heroImage ? "lg:grid-cols-2" : "max-w-3xl"}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">{content.importanceLabel}</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold text-advenco-graphite">{content.importanceHeadingLines.join(" ").trim()}</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-advenco-muted">{content.importanceBody.map(p => <p key={p}>{p}</p>)}</div>
            </div>
            {content.sideImage !== content.heroImage && <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-advenco-alabaster">
                <Image src={content.sideImage} alt={content.sideImageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-advenco-muted">{content.sideImageAlt}<ImageCredit src={content.sideImage} /></figcaption>
            </figure>}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">{content.benefits.map(card => <div key={card.title} className="border-t-2 border-advenco-teal pt-5"><h3 className="font-heading text-xl font-semibold text-advenco-graphite">{card.title}</h3><p className="mt-3 text-sm leading-relaxed text-advenco-muted">{card.body}</p></div>)}</div>
          {heroIsGuide && <figure className="mx-auto mt-12 max-w-4xl"><div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-advenco-alabaster"><Image src={content.heroImage} alt={content.heroImageAlt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-contain" /></div><figcaption className="mt-3 text-xs leading-relaxed text-advenco-muted">{content.heroImageAlt}. The exact frame and fixings depend on the selected range.</figcaption></figure>}
        </div>
      </section>

      {content.extraSections?.map((section, i) => (
        <section key={section.heading} className={i % 2 === 0 ? "bg-advenco-alabaster py-14" : "bg-white py-14"}>
          <div className={`mx-auto max-w-7xl px-6 sm:px-12 lg:px-20 ${section.image ? "grid items-center gap-10 lg:grid-cols-2" : ""}`}>
            <div className="max-w-3xl">
              <h2 className="font-heading text-2xl font-semibold text-advenco-graphite sm:text-3xl">{section.heading}</h2>
              {section.paragraphs.map(p => <p key={p} className="mt-5 leading-relaxed text-advenco-muted">{p}</p>)}
              {section.bullets && <ul className="mt-5 list-disc space-y-3 pl-5 text-advenco-muted">{section.bullets.map(p => <li key={p}>{p}</li>)}</ul>}
            </div>
            {section.image && <figure><div className="relative aspect-[4/3] bg-white"><Image src={section.image} alt={section.imageAlt ?? ""} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" /></div><figcaption className="mt-3 text-xs text-advenco-muted">{section.imageAlt}</figcaption></figure>}
          </div>
        </section>
      ))}
      <MidPageCTA productName={content.heroHeadingLines[0]} />
      <OurProcess />
      <ContactSection />
      <Footer />
    </>
  );
}
