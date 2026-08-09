"use client";

import AccordionGallery from "./AccordionGallery";

const items = [
  { image: "/hero/0km.png", label: "0 KM", link: "/0km" },
  { image: "/hero/usados.png", label: "USADOS", link: "/usados" },
  { image: "/hero/marcas.png", label: "MARCAS", link: "/marcas" },
];

export default function Hero() {
  return (
    <section className="bg-black">
      <AccordionGallery
        items={items}
        startCollapsed
        expandRatio={0.55}
        trigger="hover"
        accentColor="#B4283C"
        overlayColor="#000000"
        textColor="#ffffff"
        grayscale={false}
        showLabels
        duration={0.9}
        ease="power4.out"
        parallax={0.2}
        tilt={0}
        stagger={0.05}
        gap={0}
        radius={0}
        orientation="horizontal"
        className="lefcar-hero"
      />
    </section>
  );
}
