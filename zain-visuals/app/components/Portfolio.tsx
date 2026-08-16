import { getPortfolioItems } from "../lib/content";
import PortfolioGallery from "./PortfolioGallery";

const shots = await getPortfolioItems();

export default function Portfolio() {
  return (
    <section id="work" className="border-b border-line py-[120px]">
      <div className="mx-auto max-w-6xl px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-gold">
              Recent work
            </span>

            <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-extrabold">
              Portfolio
            </h2>
          </div>

          <a
            href="#"
            className="text-[13px] font-bold uppercase tracking-wide text-gold"
          >
            View full gallery →
          </a>
        </div>

        <PortfolioGallery shots={shots} />
      </div>
    </section>
  );
}