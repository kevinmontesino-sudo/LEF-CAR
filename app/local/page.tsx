import Image from "next/image";
import { CONFIG, buildWhatsAppLink } from "@/config";

export const metadata = {
  title: "Vení al Local | LEF-CAR Automotores",
  description:
    "Conocé LEF-CAR Automotores: nuestro local, nuestra historia, horarios de atención y contacto directo.",
};

export default function LocalPage() {
  return (
    <main className="bg-white">
      {/* ── HERO: FOTO REAL DEL LOCAL A PANTALLA COMPLETA ── */}
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
        <Image
          src="/local/local.jpg"
          alt="El local de LEF-CAR Automotores"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradiente para legibilidad, estilo Land Rover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />

        <div className="absolute inset-x-0 bottom-0 px-8 md:px-16 pb-16">
          <span className="block text-[11px] font-bold tracking-[0.35em] uppercase text-white/70 mb-4">
            {CONFIG.nombreConcesionaria} Automotores
          </span>
          <h1 className="text-white text-[clamp(30px,4.5vw,58px)] font-medium tracking-[0.28em] uppercase indent-[0.28em] leading-tight">
            Nuestro Local
          </h1>
          <p className="text-white/80 text-[14px] tracking-[0.08em] mt-4">
            {CONFIG.direccion}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={buildWhatsAppLink("Hola, quisiera coordinar una visita al local")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#111] px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-white/85 transition-colors"
            >
              Coordinar visita
            </a>
            <a
              href={CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/50 text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:border-white transition-colors"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS ── */}
      <section className="px-8 md:px-16 py-24 max-w-[860px]">
        <span className="block text-[11px] font-bold tracking-[0.3em] uppercase text-muted mb-6">
          Quiénes somos
        </span>
        <p className="text-[clamp(18px,1.6vw,24px)] leading-relaxed text-ink font-medium">
          Somos una agencia multimarca de Viedma. Trabajamos 0 km y usados
          seleccionados, con la unidad a la vista en Tucumán 588. Vení a
          verla, consultanos por WhatsApp o seguinos en Instagram para ver
          los ingresos de la semana.
        </p>
        <a
          href={CONFIG.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 mt-10 text-[12px] font-bold tracking-[0.2em] uppercase text-ink border-b-2 border-[#B4283C] pb-1 hover:text-[#B4283C] transition-colors"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          {CONFIG.instagramHandle}
        </a>
      </section>

      {/* ── VISITANOS: INFO + HORARIOS SOBRE FONDO OSCURO ── */}
      <section className="bg-[#0c0d0f] text-white px-8 md:px-16 py-24">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 min-[861px]:grid-cols-2 gap-16">
          {/* Columna: datos + CTA */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[clamp(22px,2.2vw,32px)] font-medium tracking-[0.28em] uppercase indent-[0.28em] mb-10">
                Vení al local
              </h2>

              <div className="space-y-7">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block mb-1">
                    Dirección
                  </span>
                  <p className="text-[15px]">{CONFIG.direccion}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block mb-1">
                    Teléfono
                  </span>
                  <p className="text-[15px]">{CONFIG.telefono}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block mb-1">
                    Instagram
                  </span>
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] hover:text-[#B4283C] transition-colors"
                  >
                    {CONFIG.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-12">
              <a
                href={buildWhatsAppLink("Hola, quisiera realizar una consulta")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#111] px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-white/85 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:border-white transition-colors"
              >
                Cómo llegar
              </a>
            </div>
          </div>

          {/* Columna: horarios día por día */}
          <div className="border border-white/15 p-8 md:p-10">
            <h3 className="text-[12px] font-bold tracking-[0.25em] uppercase mb-8 pb-4 border-b border-white/15">
              Horarios de atención
            </h3>
            <div className="space-y-1">
              {CONFIG.horariosDetallados.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0 text-[14px]"
                >
                  <span className="font-semibold uppercase tracking-[0.08em]">{item.dia}</span>
                  <span className="text-white/60">{item.horario}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
