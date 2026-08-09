"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import GlassSurface from "./GlassSurface";

// Logo real: 902 × 109 px → ratio 8.276
const LOGO_H = 18;
const LOGO_W = Math.round((902 / 109) * LOGO_H); // 149px
const PILL_PAD = 22;
const COLLAPSED_W = PILL_PAD + LOGO_W + PILL_PAD; // 193px — el logo entra JUSTO
const EXPANDED_W = 660;

const LINKS = [
  { name: "0 KM", href: "/0km" },
  { name: "USADOS", href: "/usados" },
  { name: "MARCAS", href: "/marcas" },
  { name: "OFICINA / CONSULTAS", href: "/local" },
];

function useLinks() {
  const pathname = usePathname();
  return LINKS.map((l) => ({
    ...l,
    active: l.href === "/marcas" ? pathname.startsWith("/marcas") : pathname === l.href,
  }));
}

function Logo() {
  return (
    <Link href="/" className="flex items-center shrink-0" title="LEF-CAR">
      <span className="logo-shine">
        <Image
          src="/logo/lef-car-mark-white.png"
          alt="LEF-CAR"
          width={LOGO_W}
          height={LOGO_H}
          className="shrink-0"
          style={{ width: LOGO_W, height: LOGO_H, objectFit: "contain" }}
          priority
        />
      </span>
    </Link>
  );
}

function NavLink({
  link,
  size = 10,
  onClick,
}: {
  link: { name: string; href: string; active: boolean };
  size?: number;
  onClick?: () => void;
}) {
  return (
    <Link
      href={link.href}
      onClick={onClick}
      className={`font-medium tracking-[0.12em] uppercase py-0.5 transition-colors duration-200 ${
        link.active ? "border-b border-[#B4283C]" : "hover:text-white"
      }`}
      style={{
        fontSize: size,
        ...(link.active
          ? { textShadow: "0 0 12px rgba(180, 40, 60, 0.7), 0 1px 8px rgba(0,0,0,0.6)", color: "#fff" }
          : { color: "rgba(255,255,255,0.95)", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }),
      }}
    >
      {link.name}
    </Link>
  );
}

/* ── DESKTOP: burbuja solo-logo que se expande al hover ── */
function DesktopNav() {
  const links = useLinks();
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="pointer-events-auto transition-[max-width] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] overflow-hidden"
      style={{
        maxWidth: expanded ? EXPANDED_W : COLLAPSED_W,
        width: "100%",
        borderRadius: 27,
        isolation: "isolate",
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <GlassSurface
        width="100%"
        height={54}
        borderRadius={27}
        borderWidth={0.08}
        brightness={35}
        opacity={0.7}
        blur={9}
        displace={0.5}
        backgroundOpacity={0.45}
        saturation={1.6}
        distortionScale={-80}
        redOffset={0}
        greenOffset={4}
        blueOffset={9}
        mixBlendMode="difference"
        className="lefcar-nav-glass"
      >
        <div
          className="w-full h-full flex items-center gap-6 flex-nowrap whitespace-nowrap"
          style={{ paddingLeft: PILL_PAD, paddingRight: PILL_PAD }}
        >
          <Logo />
          <nav
            className="flex items-center gap-5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              opacity: expanded ? 1 : 0,
              transform: expanded ? "translateX(0)" : "translateX(-16px)",
              pointerEvents: expanded ? "auto" : "none",
            }}
          >
            {links.map((link) => (
              <NavLink key={link.href} link={link} />
            ))}
          </nav>
        </div>
      </GlassSurface>
    </div>
  );
}

/* ── MOBILE: burbuja completa con logo + hamburguesa, menú desplegable ── */
function MobileNav() {
  const links = useLinks();
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-auto w-full" style={{ isolation: "isolate" }}>
      <div style={{ borderRadius: 27, overflow: "hidden" }}>
        <GlassSurface
          width="100%"
          height={54}
          borderRadius={27}
          borderWidth={0.08}
          brightness={35}
          opacity={0.7}
          blur={9}
          displace={0.5}
          backgroundOpacity={0.45}
          saturation={1.6}
          distortionScale={-80}
          redOffset={0}
          greenOffset={4}
          blueOffset={9}
          mixBlendMode="difference"
          className="lefcar-nav-glass"
        >
          <div className="w-full h-full px-5 flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setOpen(!open)}
              className="text-white/90 p-2 -mr-2 focus:outline-none"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </GlassSurface>
      </div>

      {/* Menú desplegable */}
      <div
        className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]"
        style={{
          maxHeight: open ? 320 : 0,
          opacity: open ? 1 : 0,
          marginTop: open ? 8 : 0,
        }}
      >
        <div
          className="rounded-[22px] px-7 py-6 flex flex-col gap-5"
          style={{
            backgroundColor: "rgba(10, 10, 12, 0.88)",
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          {links.map((link) => (
            <NavLink key={link.href} link={link} size={13} onClick={() => setOpen(false)} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Nav() {
  return (
    <header className="fixed top-[16px] md:top-[20px] left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      {/* Desktop */}
      <div className="hidden md:flex justify-center">
        <DesktopNav />
      </div>
      {/* Mobile */}
      <div className="md:hidden">
        <MobileNav />
      </div>
    </header>
  );
}
