export default function Footer() {
  return (
    <footer className="py-20 pb-8.5">
      <div className="mx-auto max-w-6xl px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-line pb-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3.5 text-[15px] font-extrabold uppercase tracking-[0.16em]">
              Zain Visuals
            </div>
            <p className="mb-2.5 text-[13.5px] leading-[1.7] text-muted">
              Photographer &amp; filmmaker specialising in fashion, portrait
              and brand work.
            </p>
            <p className="mb-2.5 text-[13.5px] leading-[1.7] text-muted">
              Instagram · Vimeo
            </p>
            <div className="mt-2 text-[13px] text-gold">
              ★★★★★ 5.0 on Google — 24 reviews
            </div>
          </div>
          <div>
            <h5 className="mb-4 text-[11.5px] font-bold uppercase tracking-wide text-muted">
              Services
            </h5>
            <ul className="flex flex-col gap-2.5">
              {["Fashion book", "Portrait session", "Wedding coverage", "Brand film"].map(
                (s) => (
                  <li key={s}>
                    <a href="#" className="text-[13.5px] text-ink/85 hover:text-gold">
                      {s}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h5 className="mb-4 text-[11.5px] font-bold uppercase tracking-wide text-muted">
              Company
            </h5>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#about" className="text-[13.5px] text-ink/85 hover:text-gold">About</a></li>
              <li><a href="#work" className="text-[13.5px] text-ink/85 hover:text-gold">Portfolio</a></li>
              <li><a href="#" className="text-[13.5px] text-ink/85 hover:text-gold">Blog</a></li>
              <li><a href="#contact" className="text-[13.5px] text-ink/85 hover:text-gold">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="mb-4 text-[11.5px] font-bold uppercase tracking-wide text-muted">
              Contact
            </h5>
            <p className="mb-2.5 text-[13.5px] text-muted">hello@zainvisuals.com</p>
            <p className="mb-2.5 text-[13.5px] text-muted">+234 812 000 0000</p>
            <a
              href="#contact"
              className="mt-1.5 inline-block rounded-[3px] bg-gold px-[22px] py-3 text-[13px] font-bold text-[#181712] hover:bg-[#d9b45f]"
            >
              Book session
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-[30px]">
          <div className="text-xs text-muted">© 2026 Zain Visuals — Shot on earth</div>
          <div className="text-xs text-muted">Lagos · Available worldwide</div>
        </div>
      </div>
    </footer>
  );
}
