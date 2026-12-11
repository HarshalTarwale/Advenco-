const googleReviews = "https://www.google.com/maps?cid=11981934749858153923";

export default function CustomerFeedback() {
  return <section aria-labelledby="customer-feedback-heading" className="border-y border-advenco-border bg-advenco-alabaster py-14">
    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-6 sm:px-12 lg:flex-row lg:items-center lg:px-20">
      <div className="max-w-xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">Customer feedback</p><h2 id="customer-feedback-heading" className="mt-4 font-heading text-3xl font-semibold text-advenco-graphite">Read customer reviews</h2><p className="mt-4 leading-relaxed text-advenco-muted">Visit the Advenco Blinds &amp; Shutters Leeds profile on Google to read customer feedback and see the latest reviews.</p></div>
      <a href={googleReviews} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center rounded-sm border border-advenco-teal px-6 py-3 text-sm font-semibold text-advenco-graphite hover:bg-white">Read reviews on Google <span className="ml-2" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  </section>;
}
