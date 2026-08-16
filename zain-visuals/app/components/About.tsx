import Frame from "./Frame";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="border-b border-line py-[120px]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-20 px-10 md:grid-cols-2">
        <Reveal>
          <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
            About Zain
          </span>
          <h2 className="mt-3.5 text-[clamp(30px,3.6vw,46px)] font-extrabold leading-tight">
            A visual practice built on direction, style and purpose.
          </h2>
          <p className="mt-[22px] max-w-[460px] text-[15.5px] leading-[1.75] text-ink/75">
            I&apos;m Zain, a photographer and filmmaker working across
            fashion, portraiture, weddings and brand campaigns. My edge is
            personal direction — from the first briefing call through to
            final delivery, every session is art-directed, not just shot.
          </p>
          <p className="mt-3.5 max-w-[460px] text-[15.5px] leading-[1.75] text-ink/75">
            I work primarily on location, with a studio available for
            controlled sessions. Available to travel for editorial and
            campaign work.
          </p>
          <a
            href="#"
            className="mt-[22px] inline-block border-b border-gold-dim pb-1 text-[13px] font-bold uppercase tracking-wide text-gold"
          >
            Learn more about Zain →
          </a>
        </Reveal>
        <Reveal className="order-first md:order-last">
          <div id="portrait" tag="Portrait — Studio" className="aspect-[4/5.1] rounded-sm" />
        </Reveal>
      </div>
    </section>
  );
}
