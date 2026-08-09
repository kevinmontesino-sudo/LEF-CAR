import Link from "next/link";
import { CONFIG, buildWhatsAppLink } from "@/config";

export default function VisitSection() {
  return (
    <section className="bg-white text-center py-[100px] min-[861px]:py-[120px] px-8 border-t border-line">
      <h2 className="text-[clamp(24px,2.6vw,38px)] font-medium tracking-[0.3em] uppercase indent-[0.3em] mb-[18px]">
        Vení al local
      </h2>
      <p className="text-[14px] text-muted mb-[44px] tracking-[0.05em]">
        {CONFIG.direccion}
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Link
          href="/local"
          className="bg-btn text-white px-[34px] py-[15px] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-btn-hover transition-colors duration-200"
        >
          Ver Horarios y Ubicación
        </Link>
        <a
          href={buildWhatsAppLink("Hola, quisiera coordinar una visita al local.")}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-ink text-ink px-[34px] py-[15px] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-ink hover:text-white transition-colors duration-200"
        >
          WhatsApp Comercial
        </a>
      </div>
    </section>
  );
}
