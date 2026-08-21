export default function CtaBanner() {
  return (
    <section
      id="contact"
      className="frame-texture relative border-b border-line py-[150px] text-center bg-[radial-gradient(ellipse_at_30%_40%,#37352f,#0d0d0c_70%)]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-10">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
          Available worldwide
        </span>
        <h2 className="mx-auto mb-4.5 mt-4 max-w-[680px] text-[clamp(30px,4.6vw,52px)] font-extrabold leading-[1.12]">
          Your story deserves to be documented with style.
        </h2>
        <p className="mx-auto mb-[30px] max-w-[520px] text-[15px] leading-[1.7] text-ink/80">
          Get in touch and let&apos;s build a photography or film experience
          with direction, purpose and real craft.
        </p>
        <a
          href="whatsapp://send?phone=+213796901535&text=Hi%20Zain,%20I%20would%20like%20to%20book%20a%20session."
          className="inline-block rounded-[3px] bg-gold px-[22px] py-3 text-[13px] font-bold text-[#181712] hover:bg-[#d9b45f]"
        >
          Talk to Zain
        </a>
      </div>
    </section>
  );
}
