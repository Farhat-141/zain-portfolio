// Server Component (no "use client") — it's static, so it costs zero client-side JS.
import Logo from "../../public/assets/logo/image.png";
import Image from "next/image";

export default function Header() {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#work", label: "Gallery" },
    { href: "#services", label: "Services" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-10">
        <div className="flex items-center text-[15px] font-extrabold uppercase tracking-[0.16em]">
          <Image src={Logo} alt="Zain Visuals Logo" width={50} height={50} />Zain Visuals
        </div>
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-semibold text-ink/85 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-[3px] bg-gold px-[22px] py-3 text-[13px] font-bold text-[#181712] hover:bg-[#d9b45f]"
          >
            Book a session
          </a>
        </div>
      </nav>
    </header>
  );
}
