import Frame from "./Frame";
import Reveal from "./Reveal";

// Content lives as data, so adding a new service later is a one-line change,
// not a copy-pasted block of JSX.
const services = [
  { tag: "Fashion", loc: "Editorial", title: "Fashion book" },
  { tag: "Portrait", loc: "Studio", title: "Portrait session" },
  { tag: "Wedding", loc: "On location", title: "Wedding coverage" },
  { tag: "Film", loc: "Motion", title: "Brand film" },
  { tag: "Maternity", loc: "Studio", title: "Maternity" },
  { tag: "Family", loc: "On location", title: "Family session" },
];

export default function Services() {
  return (
    <section id="services" className="border-b border-line py-[120px] text-center">
      <div className="mx-auto max-w-6xl px-10">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
          What I do
        </span>
        <h2 className="mb-[54px] mt-3.5 text-[clamp(30px,3.6vw,42px)] font-extrabold">
          Services
        </h2>
        <div className="grid grid-cols-1 gap-[22px] text-left sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Reveal key={s.title}>
              <Frame tag={s.tag} className="mb-3.5 aspect-[3/3.6] rounded-sm" />
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-gold">
                {s.loc}
              </div>
              <h4 className="mb-1 mt-1.5 text-lg font-bold">{s.title}</h4>
              <div className="text-[12.5px] text-muted">View more →</div>
            </Reveal>
          ))}
        </div>
        <div className="mt-[50px]">
          <a
            href="#"
            className="inline-block rounded-[3px] border border-white/30 px-[22px] py-3 text-[13px] font-bold hover:border-gold hover:text-gold"
          >
            View all services
          </a>
        </div>
      </div>
    </section>
  );
}
