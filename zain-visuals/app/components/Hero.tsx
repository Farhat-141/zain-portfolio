export default function Hero() {
  return (
    <section id="home">
      <div className="relative flex items-end border-b border-line  h-[88vh]">
        <div className="relative z-10 mx-auto w-full max-w-6xl px-10 pb-[70px]">
          <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
            Photographer &amp; Filmmaker
          </span>
          <h1 className="mt-3 text-[clamp(46px,7vw,86px)] font-extrabold leading-[0.98]">
            Zain
            <span className="block font-display text-[1.05em] italic font-medium text-gold">
              Visuals
            </span>
          </h1>
          <p className="mt-[22px] max-w-[460px] text-[15.5px] leading-[1.7] text-ink/80">
            Every frame built to carry truth, ease and craft. Specialising in
            fashion editorials, portrait sessions and brand film — based
            between Lagos and remote worldwide.
          </p>
          <div className="mt-[34px] flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-[3px] bg-gold px-[22px] py-3 text-[13px] font-bold text-[#181712] hover:bg-[#d9b45f]"
            >
              Book your session
            </a>
            <a
              href="#work"
              className="rounded-[3px] border border-white/30 px-[22px] py-3 text-[13px] font-bold hover:border-gold hover:text-gold"
            >
              View portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
