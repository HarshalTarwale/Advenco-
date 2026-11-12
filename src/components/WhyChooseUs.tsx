import Image from "next/image";
import Link from "next/link";

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-us-heading" className="bg-advenco-alabaster py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-12 lg:grid-cols-2 lg:px-20">
        <Image src="/images/products/woodvenetianblinds4.webp" alt="White Venetian blinds with contrasting dark tapes across a kitchen window" width={1599} height={899} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-sm object-cover" />
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">Advice for your windows</p>
          <h2 id="why-choose-us-heading" className="font-heading text-3xl font-semibold leading-tight text-advenco-graphite sm:text-4xl">Why Choose Advenco Blinds &amp; Shutters?</h2>
          <p className="mt-6 leading-relaxed text-advenco-muted">Choosing window coverings starts with how you use your room. We help you compare styles, think through light and privacy, and find an option that suits your windows and budget.</p>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-advenco-graphite-mid">
            {["Advice on materials, colours and finishes", "Made-to-measure options for compatible windows and doors", "Help with measuring, fitting and looking after your blinds"].map(text => <li key={text} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-advenco-teal" />{text}</li>)}
          </ul>
          <Link href="#contact" className="mt-7 inline-block font-semibold text-advenco-teal hover:underline">Talk to our team &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
