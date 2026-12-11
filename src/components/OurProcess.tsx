const steps = [
  { title: "Tell us what you need", description: "Let us know about your room, windows and preferred style. We can help you compare suitable options." },
  { title: "Measure and choose", description: "Confirm your window measurements, materials and controls. We will explain the price and fitting arrangements before you order." },
  { title: "Arrange your fitting", description: "Agree a suitable fitting appointment with our team and learn how to operate and care for your new blinds or shutters." },
];

export default function OurProcess() {
  return <section id="our-process" aria-labelledby="our-process-heading" className="bg-white py-16 lg:py-24"><div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">How it works</p>
    <h2 id="our-process-heading" className="mt-4 font-heading text-3xl font-semibold text-advenco-graphite sm:text-4xl">From choosing to fitting</h2>
    <ol className="mt-10 grid gap-8 md:grid-cols-3">{steps.map((step, i) => <li key={step.title} className="border-t border-advenco-border pt-6"><p aria-hidden="true" className="text-4xl font-light text-advenco-teal/60">0{i + 1}</p><h3 className="mt-5 font-heading text-xl font-semibold text-advenco-graphite">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-advenco-muted">{step.description}</p></li>)}</ol>
  </div></section>;
}
