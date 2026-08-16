const faqs = [
  {
    q: "How much does a photography session cost?",
    a: "Pricing depends on the format — portrait, editorial, wedding or film — and session length. Reach out with your brief and I'll send a tailored quote.",
  },
  {
    q: "Does Zain travel outside the home base?",
    a: "Yes — editorial, campaign and wedding work is available on location worldwide, with travel arranged as part of the booking.",
  },
  {
    q: "How long until I receive the final images?",
    a: "Portrait and editorial sessions are typically delivered within 10–14 days. Wedding and film projects take a little longer depending on scope.",
  },
  {
    q: "Do I need prior experience being photographed?",
    a: "Not at all. Direction is guided on set — first-timers and seasoned clients get the same level of care.",
  },
  {
    q: "What's the best time of day for outdoor sessions?",
    a: "Golden hour, just after sunrise or before sunset, gives the softest and most flattering light — I'll help plan the exact time for your date.",
  },
  {
    q: "How does booking work?",
    a: "Send a message with your date and vision, I'll confirm availability, share a quote, and lock the session with a deposit.",
  },
];

// No "use state" or "use client" here — the native <details>/<summary> elements
// give us a working accordion with zero JavaScript, which is worth defaulting
// to before reaching for a client component.
export default function Faq() {
  return (
    <section className="border-b border-line py-[120px] text-center">
      <div className="mx-auto max-w-6xl px-10">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
          Frequently asked
        </span>
        <h2 className="mb-[50px] mt-3.5 text-[clamp(28px,3.4vw,40px)] font-extrabold">
          Questions about working with Zain
        </h2>
        <div className="mx-auto max-w-[760px] text-left">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-[22px]">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[15.5px] font-semibold">
                {f.q}
                <span className="ml-5 text-xl font-normal text-gold group-open:hidden">
                  +
                </span>
                <span className="ml-5 hidden text-xl font-normal text-gold group-open:inline">
                  –
                </span>
              </summary>
              <p className="mt-3.5 max-w-[640px] text-[14.5px] leading-[1.7] text-ink/70">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
