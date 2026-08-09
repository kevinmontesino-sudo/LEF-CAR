"use client";

import { useState } from "react";

interface BrandLogoProps {
  slug: string;
  nombre: string;
  /** Alto del logo en px (el ancho se ajusta solo) */
  size?: number;
  className?: string;
}

/**
 * Logo oficial de marca con tratamiento premium:
 * - Monocromo blanco y semi-apagado en reposo
 * - A color / brillante al hover (lo maneja el contenedor con group-hover)
 * - Si el archivo no existe todavía, cae automáticamente al nombre en texto
 *
 * Espera los archivos en /public/marcas-logos/{slug}.png  (fondo transparente)
 */
export default function BrandLogo({ slug, nombre, size = 44, className = "" }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-white text-[14px] font-medium tracking-[0.28em] uppercase indent-[0.28em]">
        {nombre}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/marcas-logos/${slug}.png`}
      alt={`Logo ${nombre}`}
      style={{ height: size, width: "auto", maxWidth: "70%", objectFit: "contain" }}
      className={`select-none brand-logo-img ${className}`}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
