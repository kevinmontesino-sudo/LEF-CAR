"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Duración del loader (ms)
const FIRST_LOAD_MS = 2000; // primera entrada al sitio
const TRANSITION_MS = 1100; // cambio de sección (más corto para no frenar la navegación)
const FADE_MS = 450; // fundido de salida

export default function PageLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const firstRef = useRef(true);

  useEffect(() => {
    const duration = firstRef.current ? FIRST_LOAD_MS : TRANSITION_MS;
    firstRef.current = false;

    setVisible(true);
    setFading(false);

    const fadeTimer = setTimeout(() => setFading(true), duration - FADE_MS);
    const hideTimer = setTimeout(() => setVisible(false), duration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="lefcar-loader"
      style={{ opacity: fading ? 0 : 1 }}
      aria-hidden="true"
    >
      <div className="lefcar-loader__inner">
        <span className="lefcar-loader__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/lef-car-mark-white.png"
            alt=""
            draggable={false}
          />
        </span>
        <span className="lefcar-loader__bar" />
      </div>
    </div>
  );
}
