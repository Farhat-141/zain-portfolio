import Reveal from "./Reveal";

const quotes = [
  {
    text: "I'd been looking for a professional who understood our vision without needing everything spelled out. Impeccable, delightful attention to detail.",
    name: "Amara Bello",
    role: "Fashion book",
  },
  {
    text: "Zain is a giant behind the camera. First time we felt fully at ease. Worth every minute given to the process.",
    name: "Kelechi Obi",
    role: "Portrait session",
  },
  {
    text: "One of the best parts of my wedding was the result — I'm so happy with it. Truly professional.",
    name: "Leo Marques",
    role: "Corporate event",
  },
];

const messages = [
  {
    from: "Zain Visuals",
    in: "Hi! Loved the previews, when can we see the full set?",
    out: "Sending the full gallery today 🎞️",
  },
  {
    from: "Client — Amara",
    in: "These are incredible, thank you so much",
    out: "So glad you love them!",
  },
  {
    from: "Client — Kelechi",
    in: "Can we book another session next month?",
    out: "Of course, let's find a date",
  },
  {
    from: "Client — Leo",
    in: "The film turned out better than we imagined",
    out: "That means a lot, thank you 🙏",
  },
];

export default function Testimonials() {
  return (
    <section className="border-b border-line py-[110px] pb-[60px] text-center">
      <div className="mx-auto max-w-6xl px-10">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
          Real feedback
        </span>
        <h2 className="mb-[46px] mt-3.5 text-[clamp(28px,3.4vw,38px)] font-extrabold">
          What clients say
        </h2>
        <div className="mb-[70px] grid grid-cols-1 gap-[22px] text-left md:grid-cols-3">
          {quotes.map((q) => (
            <Reveal key={q.name}>
              <div className="rounded h-full border border-line bg-panel px-[26px] py-7">
                <div className="mb-3.5 tracking-[2px] text-gold">★★★★★</div>
                <p className="mb-4.5 text-[14.5px] leading-[1.7] text-ink/85">
                  &ldquo;{q.text}&rdquo;
                </p>
                <div>
                  <b className="block text-[13.5px]">{q.name}</b>
                  <span className="text-xs text-muted">{q.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <span className="mb-11 block text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
          Real messages from clients
        </span>
        <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 md:grid-cols-4">
          {messages.map((m) => (
            <Reveal key={m.from}>
              <div className="overflow-hidden rounded-lg border border-line bg-panel-2">
                <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  <span className="text-[11.5px] font-bold text-ink/80">
                    {m.from}
                  </span>
                </div>
                <div className="flex flex-col gap-2 px-3.5 py-4">
                  <div className="max-w-[88%] self-start rounded-lg rounded-bl-[2px] bg-[#2a2a26] px-2.5 py-2 text-[11.5px] leading-normal text-ink/80">
                    {m.in}
                  </div>
                  <div className="max-w-[88%] self-end rounded-lg rounded-br-[2px] bg-gold px-2.5 py-2 text-[11.5px] font-semibold leading-normal text-[#181712]">
                    {m.out}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
