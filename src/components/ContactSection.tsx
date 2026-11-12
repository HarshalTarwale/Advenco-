"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";

const email = "info@advencoblindsandshutters.co.uk";
const initialForm = { name: "", email: "", phone: "", postcode: "", message: "", website: "" };

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const requestId = useRef<string | null>(null);
  const sending = useRef(false);
  const status = useRef<HTMLDivElement>(null);
  const emailBody = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nPostcode: ${form.postcode}\n\n${form.message}`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Website quote enquiry")}&body=${encodeURIComponent(emailBody)}`;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setState("sending");
    setError("");
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestId.current },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setState("error");
        setError(typeof result.error === "string" ? result.error : "We couldn't send your enquiry. Please try again, call us or use the email option below.");
        return;
      }
      setState("sent");
      setForm(initialForm);
      requestId.current = null;
    } catch {
      setState("error");
      setError("We couldn't confirm your enquiry was sent. Your details are still here. Please try again or contact us by phone or email.");
    } finally {
      sending.current = false;
      requestAnimationFrame(() => status.current?.focus());
    }
  }

  return <section id="contact" aria-labelledby="contact-heading" className="bg-advenco-graphite py-16 text-white lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-12 lg:grid-cols-2 lg:gap-20 lg:px-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-advenco-teal">Get in touch</p>
        <h2 id="contact-heading" className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">Request a Quote</h2>
        <p className="mt-6 max-w-md leading-relaxed text-white/75">Tell us about your windows and the style you have in mind. Include your postcode so we can check measuring and fitting availability.</p>
        <a href="tel:08000541880" className="mt-8 block font-semibold hover:text-advenco-teal">Call us on 0800 054 1880</a>
        <a href={`mailto:${email}`} className="mt-4 block break-all text-sm text-white/80 hover:text-advenco-teal">{email}</a>
        <p className="mt-8 text-sm leading-relaxed text-white/60">You can also email your enquiry directly. Your email app lets you review the details before sending.</p>
      </div>
      <div>
        <div ref={status} tabIndex={-1} role={state === "error" ? "alert" : "status"} aria-live="polite" className="outline-none">
          {state === "sent" && <div className="rounded-sm border border-advenco-teal p-6"><h3 className="font-heading text-xl font-semibold">Thank you for your enquiry</h3><p className="mt-3 text-sm text-white/75">Your enquiry has been sent. Our team will be in touch to discuss your windows.</p><button type="button" className="mt-5 text-sm font-semibold text-advenco-teal hover:underline" onClick={() => setState("idle")}>Send another enquiry</button></div>}
          {state === "error" && <p className="mb-6 rounded-sm border border-amber-300/50 p-4 text-sm leading-relaxed text-amber-100">{error}</p>}
        </div>
        {state !== "sent" && <form onSubmit={submit} className="space-y-6" aria-label="Request a quote" aria-busy={state === "sending"}>
          <div className="grid gap-6 sm:grid-cols-2">
            {([
              ["name", "Full name", "text", true, "name", 100],
              ["email", "Email", "email", true, "email", 254],
              ["phone", "Phone", "tel", false, "tel", 40],
              ["postcode", "Postcode", "text", true, "postal-code", 16],
            ] as const).map(([name, label, type, required, autoComplete, maxLength]) => <div key={name}><label htmlFor={`contact-${name}`} className="form-label">{label}{required ? " *" : ""}</label><input id={`contact-${name}`} name={name} type={type} autoComplete={autoComplete} required={required} maxLength={maxLength} value={form[name]} onChange={event => { setForm(current => ({ ...current, [name]: event.target.value })); requestId.current = null; }} className="form-input" disabled={state === "sending"} /></div>)}
          </div>
          <div><label htmlFor="contact-message" className="form-label">How can we help? *</label><textarea id="contact-message" name="message" required maxLength={4000} rows={5} value={form.message} onChange={event => { setForm(current => ({ ...current, message: event.target.value })); requestId.current = null; }} placeholder="Product style, number of windows and any questions" className="form-input resize-y" disabled={state === "sending"} /></div>
          <div hidden aria-hidden="true"><label htmlFor="contact-website">Leave this blank</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={event => setForm(current => ({ ...current, website: event.target.value }))} /></div>
          <p className="text-xs leading-relaxed text-white/65">Fields marked * are required. We use these details to respond to your enquiry. Read our <Link href="/privacy-policy/" className="underline hover:text-white">Privacy Policy</Link>.</p>
          <button id="contact-submit-btn" type="submit" disabled={state === "sending"} className="w-full rounded-sm bg-advenco-teal px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-advenco-teal-dark disabled:opacity-60">{state === "sending" ? "Sending…" : "Send Enquiry"}</button>
          <a href={mailto} className="block text-center text-sm font-semibold text-white/80 underline hover:text-white">Email this enquiry instead</a>
        </form>}
      </div>
    </div>
  </section>;
}
