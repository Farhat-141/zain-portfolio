/*
  Frame is a placeholder for a real photo.
  Swap it for next/image once you have actual shots — see the README for how.
  Keeping it as its own component now means you only update one place later.
*/
export default function Frame({
  tag,
  className = "",
}: {
  tag: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-line] ${className}`}
    >
      <span className="absolute bottom-3 left-3.5 text-[11px] font-semibold uppercase tracking-wide text-ink/55">
        {tag}
      </span>
    </div>
  );
}
