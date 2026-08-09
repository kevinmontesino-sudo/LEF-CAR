"use client";

import { usePathname } from "next/navigation";
import { CONFIG } from "@/config";

export default function Footer() {
  const pathname = usePathname();

  // La home es presentación pura a pantalla completa: sin footer, sin scroll.
  if (pathname === "/") return null;

  return (
    <footer className="px-8 py-[40px] border-t border-line flex flex-col min-[861px]:flex-row justify-between items-center gap-[10px] min-[861px]:gap-0 text-[11px] tracking-[0.12em] uppercase text-muted">
      <span>{CONFIG.nombreConcesionaria}</span>
      <span>© {new Date().getFullYear()} · Todos los derechos reservados</span>
    </footer>
  );
}
